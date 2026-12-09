const form = document.querySelector("#campusmate-form");
const result = document.querySelector("#campusmate-form-result");
const preview = document.querySelector("#campusmate-form-text");
const saveButton = document.querySelector("#campusmate-save-form");
const labels = {
  ko: { draft: "작성 초안", name: "이름", student_id: "학번", department: "학과", extra: "기간 또는 근무처", reason: "신청 사유 또는 요청 사항", help: "실제 제출 전 담당 부서의 공식 양식과 제출 절차를 확인하세요." },
  en: { draft: "Draft", name: "Name", student_id: "Student ID", department: "Department", extra: "Dates or employer", reason: "Reason or request", help: "Check the official form and submission process with the responsible office before submitting." }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameField = document.querySelector("#campusmate-name");
  nameField.value = nameField.value.trim();
  if (!form.reportValidity()) return;
  const terms = document.documentElement.lang === "ko" ? labels.ko : labels.en;
  const title = form.querySelector("select").selectedOptions[0].textContent;
  const fields = Object.entries({
    name: "#campusmate-name", student_id: "#campusmate-student", department: "#campusmate-dept",
    extra: "#campusmate-extra", reason: "#campusmate-reason"
  }).map(([key, selector]) => [terms[key], document.querySelector(selector).value.trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => label + ": " + value);
  preview.textContent = [title + " (" + terms.draft + ")", "", ...fields, "", terms.help].join("\n");
  result.hidden = false;
  saveButton.disabled = false;
});

form.addEventListener("input", () => {
  result.hidden = true;
  saveButton.disabled = true;
});

saveButton.addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([preview.textContent], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "campusmate-form-draft.txt";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

