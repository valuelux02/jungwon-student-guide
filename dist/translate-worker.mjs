import { env, pipeline } from "./vendor/transformers.mjs";

const codes = {
  ko: "kor_Hang", en: "eng_Latn", km: "khm_Khmr", uz: "uzn_Latn", vi: "vie_Latn", ne: "npi_Deva",
};

env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;
env.backends.onnx.wasm.wasmPaths = new URL("./vendor/", import.meta.url).href;

let model;
self.onmessage = async ({ data: { groups, source, target } }) => {
  try {
    if (!model) {
      self.postMessage({ kind: "loading" });
      model = await pipeline("translation", "Xenova/nllb-200-distilled-600M", {
        revision: "261c31d1a5732c67cdd16d80e8d6088507c7ccea",
        device: "wasm",
        dtype: "q8",
      });
    }
    const total = groups.reduce((sum, group) => sum + group.length, 0);
    let done = 0;
    const translated = [];
    for (const group of groups) {
      const parts = [];
      for (const chunk of group) {
        const [result] = await model(chunk, { src_lang: codes[source], tgt_lang: codes[target], max_new_tokens: 256, num_beams: 1 });
        parts.push(result.translation_text);
        self.postMessage({ kind: "progress", done: ++done, total });
      }
      translated.push(parts.join(" "));
    }
    self.postMessage({ kind: "result", text: translated.join("\n\n") });
  } catch {
    self.postMessage({ kind: "error" });
  }
};
