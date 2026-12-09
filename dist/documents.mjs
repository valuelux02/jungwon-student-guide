const get = (id) => document.getElementById(id);
const form = get("translation-form");
const fileInput = get("document-file");
const original = get("document-text");
const from = get("document-from");
const to = get("document-to");
const result = get("translation-result");
const output = get("translated-text");
const status = get("translation-status");
const submit = form.querySelector('button[type="submit"]');
const maxCharacters = 6000;
const maxPages = 20;

let statusKey = "";
let statusDetail = "";
let fileRevision = 0;
let active;
let worker;
let workerReject;
let docxLibrary;
let previousLanguage = document.documentElement.lang;

for (const [code, name] of Object.entries(languageNames)) {
  for (const field of [from, to]) {
    const option = new Option(name, code);
    option.lang = code;
    field.add(option);
  }
}
from.value = "ko";
to.value = previousLanguage === "ko" ? "en" : previousLanguage;

function showStatus(key, detail = "") {
  statusKey = key;
  statusDetail = detail;
  status.textContent = key ? ui(key) + detail : "";
}

document.addEventListener("guide-language", ({ detail }) => {
  if (to.value === previousLanguage && detail !== from.value && !active) to.value = detail;
  previousLanguage = detail;
  showStatus(statusKey, statusDetail);
});

function hideResult() {
  result.hidden = true;
  output.textContent = "";
}

async function readPdf(buffer) {
  const pdfjs = await import("./vendor/pdf.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdf.worker.mjs", import.meta.url).href;
  const task = pdfjs.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false, useWasm: false });
  try {
    const pdf = await task.promise;
    if (pdf.numPages > maxPages) throw new Error("pagesError");
    const pages = [];
    for (let number = 1; number <= pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => (item.str ?? "") + (item.hasEOL ? "\n" : " ")).join(""));
      if (pages.join("\n\n").length > maxCharacters) throw new Error("tooLong");
    }
    return pages.join("\n\n");
  } finally {
    await task.destroy();
  }
}

async function readDocx(buffer) {
  docxLibrary ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL("./vendor/mammoth.js", import.meta.url).href;
    script.onload = () => resolve(window.mammoth);
    script.onerror = () => {
      docxLibrary = undefined;
      script.remove();
      reject(new Error("fileError"));
    };
    document.head.append(script);
  });
  const mammoth = await docxLibrary;
  return (await mammoth.extractRawText({ arrayBuffer: buffer })).value;
}

async function readDocument(file) {
  if (file.size > 5 * 1024 * 1024) throw new Error("sizeError");
  const extension = file.name.split(".").at(-1).toLowerCase();
  const bytes = await file.arrayBuffer();
  if (extension === "pdf") return readPdf(bytes);
  if (extension === "docx") return readDocx(bytes);
  if (extension === "txt") return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  throw new Error("fileError");
}

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;
  const revision = ++fileRevision;
  original.value = "";
  hideResult();
  submit.disabled = true;
  showStatus("reading");
  try {
    const text = (await readDocument(file)).trim();
    if (revision !== fileRevision) return;
    if (!text) throw new Error("emptyDocument");
    if (text.length > maxCharacters) throw new Error("tooLong");
    original.value = text;
    showStatus("");
  } catch (error) {
    if (revision !== fileRevision) return;
    const known = ["sizeError", "pagesError", "tooLong", "emptyDocument", "fileError"];
    showStatus(known.includes(error.message) ? error.message : "fileError");
  } finally {
    if (revision === fileRevision) submit.disabled = false;
  }
});

function splitText(text, locale) {
  const segmenter = new Intl.Segmenter(locale, { granularity: "sentence" });
  return text.split(/\r?\n+/).filter((line) => line.trim()).map((line) => {
    return Array.from(segmenter.segment(line), ({ segment }) => {
      return segment.trim().match(/.{1,160}/gu) ?? [];
    }).flat();
  });
}

async function nativeTranslator(sourceLanguage, targetLanguage, signal) {
  if (!globalThis.Translator) return;
  const config = { sourceLanguage, targetLanguage };
  try {
    const availability = await Translator.availability(config);
    if (availability === "unavailable") return;
    return await Translator.create({ ...config, signal });
  } catch {
    if (signal.aborted) throw signal.reason;
  }
}

function offlineTranslation(groups, source, target) {
  worker ??= new Worker(new URL("./translate-worker.mjs", import.meta.url), { type: "module" });
  return new Promise((resolve, reject) => {
    workerReject = reject;
    worker.onmessage = ({ data }) => {
      if (data.kind === "loading") showStatus("loadingModel");
      if (data.kind === "progress") showStatus("translating", ` ${data.done}/${data.total}`);
      if (data.kind === "result") resolve(data.text);
      if (data.kind === "error") reject(new Error("translateError"));
    };
    worker.onerror = () => {
      worker?.terminate();
      worker = undefined;
      reject(new Error("translateError"));
    };
    worker.postMessage({ groups, source, target });
  }).finally(() => {
    workerReject = undefined;
  });
}

async function translate(text, source, target, signal) {
  const groups = splitText(text, source);
  showStatus("loadingModel");
  const native = await nativeTranslator(source, target, signal);
  signal.throwIfAborted();
  if (!native) return offlineTranslation(groups, source, target);
  try {
    const total = groups.reduce((sum, group) => sum + group.length, 0);
    let done = 0;
    const translated = [];
    for (const group of groups) {
      const parts = [];
      for (const chunk of group) {
        parts.push(await native.translate(chunk, { signal }));
        showStatus("translating", ` ${++done}/${total}`);
      }
      translated.push(parts.join(" "));
    }
    return translated.join("\n\n");
  } finally {
    native.destroy();
  }
}

function syncBusy() {
  const busy = Boolean(active);
  for (const field of [fileInput, original, from, to, submit]) field.disabled = busy;
  form.setAttribute("aria-busy", String(busy));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (active) return;
  const text = original.value.trim();
  if (!text) return showStatus("emptyDocument");
  if (from.value === to.value) return showStatus("sameLanguage");
  const converter = new AbortController();
  active = converter;
  syncBusy();
  hideResult();
  try {
    const translated = await translate(text, from.value, to.value, converter.signal);
    converter.signal.throwIfAborted();
    if (!translated.trim()) throw new Error("translateError");
    output.textContent = translated;
    output.lang = to.value;
    result.hidden = false;
    showStatus("translated");
  } catch {
    if (!converter.signal.aborted) showStatus("translateError");
  } finally {
    if (active === converter) {
      active = undefined;
      syncBusy();
    }
  }
});

get("translation-clear").addEventListener("click", () => {
  fileRevision++;
  if (active) {
    active.abort();
    active = undefined;
    if (workerReject) {
      worker?.terminate();
      worker = undefined;
      workerReject(new Error("Cancelled"));
    }
  }
  syncBusy();
  fileInput.value = "";
  original.value = "";
  hideResult();
  showStatus("");
});

for (const field of [from, to, original]) {
  field.addEventListener("input", () => {
    if (!result.hidden) {
      hideResult();
      showStatus("");
    }
  });
}

get("translation-download").addEventListener("click", () => {
  const file = new Blob([output.textContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `jungwon-translation-${output.lang}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
