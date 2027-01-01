/* لصق قائمة الطلاب من إكسل: يُحمَّل بعد app.js */
roster = function () {
  top_("قائمة الطلاب المسموح بهم");
  const box = document.getElementById("v");
  box.innerHTML = `<div class="box">
    <p>انسخ الأعمدة من إكسل بهذا الترتيب: الرقم الجامعي، الاسم، الهاتف، الكلية، القسم، المستوى، العنوان</p>
    <textarea id="im" rows="10" style="width:100%;white-space:pre" placeholder="الصق هنا"></textarea>
    <p id="ic"></p>
    <button class="btn" id="is">حفظ الجميع</button></div>`;
  const area = box.querySelector("#im"), info = box.querySelector("#ic"), btn = box.querySelector("#is");

  const digits = s => s.replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const parse = () => {
    const good = [], bad = [];
    area.value.split("\n").forEach((line, i) => {
      if (!line.trim()) return;
      // إكسل يفصل الأعمدة بـ Tab، وتُقبل الفاصلة للكتابة اليدوية
      const c = line.split(line.includes("\t") ? "\t" : /[,،]/).map(x => x.trim());
      const no = digits(c[0] || "").toLowerCase(), name = (c[1] || "").replace(/[,،]/g, " ");
      if (!/^[a-z0-9-]{3,20}$/.test(no) || !name) return bad.push(i + 1);
      good.push({no, name, phone: digits(c[2] || ""), college: c[3] || "",
        dept: c[4] || "", level: c[5] || "", address: c[6] || ""});
    });
    return {good, bad};
  };

  area.oninput = () => {
    const {good, bad} = parse();
    info.textContent = "جاهز للحفظ: " + good.length +
      (bad.length ? " · أسطر لن تُحفظ: " + bad.join("، ") : "");
  };

  btn.onclick = async () => {
    const {good, bad} = parse();
    if (!good.length) return notify("لا يوجد سطر صحيح", "err");
    if (!db) return notify("تعمل بعد ربط قاعدة البيانات", "info");
    if (bad.length && !await ask("توجد أسطر غير صحيحة. حفظ الصحيحة فقط؟")) return;
    btn.disabled = true;
    const {data, error} = await db.rpc("u_import", {rows: good});
    btn.disabled = false;
    if (error) return notify("لم تُحفظ القائمة: " + error.message, "err");
    notify("تم حفظ " + data + " سجل", "ok");
  };
};
