/* الملف الشخصي: يُحمَّل بعد app.js و newui.js */
(() => {
const ICON = "M9 11a4 4 0 100-8 4 4 0 000 8M2 21c0-7 14-7 14 0M16 8h6M16 12h6M18 16h4";
EXTRA.people = [ICON, "دليل الأشخاص", Object.keys(ROLES)];
FI.people = ["M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-9 14-9 14 0zM16 7h6v2h-6zM16 11h6v2h-6z", "#0a3fbf"];
Object.values(ROLEVIEW).forEach(list => list.push("people"));
Object.assign(EN, {"دليل الأشخاص":"People directory","رقم البطاقة":"Card number","الهاتف":"Phone","الكلية":"College","القسم":"Department","المستوى":"Level","العنوان":"Address","البريد":"Email","ابحث بالاسم":"Search by name"});

const FIELDS = [["username","رقم البطاقة"],["email","البريد"],["phone","الهاتف"],["college","الكلية"],["dept","القسم"],["level","المستوى"],["address","العنوان"]];
const EDIT = FIELDS.slice(2);
const view = () => document.getElementById("v");

const css = document.createElement("style");
css.textContent = `
.pf-row{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid #8884}
.pf-row bdi{text-align:end;overflow-wrap:anywhere}
.pf-name{display:block;width:100%;text-align:start;border:0;color:inherit;font:inherit;cursor:pointer}
.pf-img{width:120px;height:120px;border-radius:50%;object-fit:cover}
.pc,.xu{cursor:pointer}`;
document.head.append(css);

async function fetchOne(id) {
  const {data, error} = await db.rpc("u_profile_view", {uid: id});
  return error ? null : data;
}
const rows = p => FIELDS.filter(([k]) => k in p).map(([k, t]) =>
  `<div class="pf-row"><span>${t}</span><bdi>${esc(p[k] || "غير مسجل")}</bdi></div>`).join("");

async function people() {
  top_("دليل الأشخاص");
  if (!db) { view().innerHTML = "<p>تعمل بعد ربط قاعدة البيانات</p>"; return; }
  const box = view();
  const {data, error} = await db.rpc("u_directory");
  if (!box.isConnected) return;
  if (error) { box.innerHTML = "<p>تعذر تحميل الأسماء، تأكد من تشغيل ملف profile.sql</p>"; return; }
  box.innerHTML = '<input id="pq" placeholder="ابحث بالاسم"><div id="pl"></div>';
  const q = box.querySelector("#pq"), list = box.querySelector("#pl");
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    list.innerHTML = data.filter(p => ((p.full_name || "") + " " + (p.username || "")).toLowerCase().includes(s))
      .map(p => `<button class="box pf-name" data-id="${esc(p.id)}"><b>${esc(p.full_name || p.username)}</b><br><small>${esc(ROLES[p.role] || p.role)}</small></button>`)
      .join("") || "<p>لا توجد أسماء.</p>";
    list.querySelectorAll("[data-id]").forEach(b => b.onclick = () => details(b.dataset.id));
  };
  q.oninput = draw;
  draw();
}

async function details(id) {
  top_("الملف الشخصي");
  document.getElementById("back").onclick = people;
  const box = view();
  const p = await fetchOne(id);
  if (!box.isConnected) return;
  if (!p) { box.innerHTML = "<p>تعذر عرض البيانات</p>"; return; }
  const name = p.full_name || p.username || "؟";
  box.innerHTML = `<div class="box" style="text-align:center">
    ${p.avatar ? `<img class="pf-img" src="${esc(p.avatar)}" alt="">` : `<div class="av big">${esc(name[0])}</div>`}
    <h3>${esc(name)}</h3><p>${esc(ROLES[p.role] || p.role)}</p></div>
    ${FIELDS.some(([k]) => k in p) ? `<div class="box">${rows(p)}</div>` : ""}`;

  if (["admin","affairs"].includes(me.role)) {
    box.insertAdjacentHTML("beforeend", `<div class="box"><b>تعديل البيانات</b>${EDIT.map(([k, t]) =>
      `<input id="pe_${k}" placeholder="${t}" value="${esc(p[k] || "")}">`).join("")}<button class="btn" id="pe_save">حفظ</button></div>`);
    box.querySelector("#pe_save").onclick = async () => {
      const args = {uid: id};
      EDIT.forEach(([k]) => args["f_" + k] = box.querySelector("#pe_" + k).value.trim());
      const {error} = await db.rpc("u_profile_edit", args);
      if (error) return notify("لم يتم الحفظ", "err");
      notify("تم الحفظ", "ok");
      details(id);
    };
  }
}

/* صفحة "حسابي": إضافة كل البيانات تحت الصورة */
const oldProfile = profile;
profile = async function () {
  await oldProfile();
  if (!db) return;
  const box = view();
  const p = await fetchOne(me.id);
  if (!p || !box || !box.isConnected) return;
  box.querySelector(".box").insertAdjacentHTML("afterend", `<div class="box">${rows(p)}</div>`);
};

const oldPage = page;
page = async function (k) {
  return k === "people" ? people() : oldPage(k);
};

/* الضغط على اسمك في الرئيسية أو القائمة يفتح ملفك */
document.addEventListener("click", e => {
  const hit = e.target.closest(".pc, .xu");
  if (!hit || !me) return;
  const menu = hit.closest(".xdw");
  if (menu) menu.remove();
  profile();
});
})();
