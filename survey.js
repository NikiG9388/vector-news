"use strict";
const form = document.querySelector("#survey");
const done = document.querySelector("#done");
let csv = "";

function csvCell(value) {
  const clean = String(value).trim();
  const safe = /^[=+@-]/.test(clean) ? "'" + clean : clean;
  return '"' + safe.replaceAll('"', '""') + '"';
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const fields = ["rating0","reason0","rating1","reason1","rating2","reason2","noticed"];
  for (const field of fields.filter((name) => name.startsWith("reason"))) {
    if (!data.get(field).trim()) {
      form.elements[field].value = "";
      form.elements[field].reportValidity();
      return;
    }
  }
  const header = ["Четырёхдневная неделя — оценка","Четырёхдневная неделя — объяснение","Интернет-волонтёрство — оценка","Интернет-волонтёрство — объяснение","ИИ в школе — оценка","ИИ в школе — объяснение","Заметил учебный характер"];
  csv = "\uFEFF" + [header, fields.map((field) => data.get(field))].map((row) => row.map(csvCell).join(",")).join("\r\n") + "\r\n";
  form.reset();
  form.hidden = true;
  done.hidden = false;
  done.focus();
});

document.querySelector("#download").addEventListener("click", () => {
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "vector-news-answers.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.querySelector("#reset").addEventListener("click", () => {
  csv = "";
  done.hidden = true;
  form.hidden = false;
  form.querySelector("input").focus();
});

form.querySelector('button[type="submit"]').disabled = false;
