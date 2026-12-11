// Этот код вставляется в script.google.com, НЕ на GitHub (здесь ответы)
const KEY = ["5.8", "6", "36", "10", "2"];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const esc = s => String(s || "").slice(0, 100).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const norm = s => String(s || "").replace(/\s/g, "").replace(",", ".").replace("−", "-");
  let score = 0;
  const rows = KEY.map((right, i) => {
    const answer = d["q" + (i + 1)];
    const ok = norm(answer) !== "" && Number(norm(answer)) === Number(right);
    if (ok) score++;
    return "<tr><td>" + (i + 1) + "</td><td>" + esc(answer) + "</td><td>" + right +
      "</td><td>" + (ok ? "верно" : "ОШИБКА") + "</td></tr>";
  }).join("");
  const name = esc(d.name);
  const html = '<meta charset="utf-8"><h2>Бланк: ' + name + "</h2><p>Балл: " + score + " из " + KEY.length +
    '</p><table border="1" cellpadding="6"><tr><th>№</th><th>Ответ ученика</th><th>Правильный</th><th>Итог</th></tr>' +
    rows + "</table>";
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: "ОГЭ: " + String(d.name).slice(0, 60) + ", " + score + "/" + KEY.length,
    body: "Бланк во вложении.",
    attachments: [Utilities.newBlob(html, "text/html", "blank.html")]
  });
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
