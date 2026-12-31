/* التصميم البنفسجي */
const T_C = "#3f249c";
const TI = {
 courses:"M2 4c4-1 7 0 9 2v15c-2-2-5-3-9-2zM22 4c-4-1-7 0-9 2v15c2-2 5-3 9-2z",
 results:"M3 14h4v7H3zM10 10h4v11h-4zM17 4h4v17h-4z",
 schedule:"M7 2h2v2h6V2h2v2h4v18H3V4h4zM5 10v10h14V10zM7 12h4v4H7z",
 news:"M3 10v4h3l2 6h3l-2-6h1l8 4V6l-8 4zM20 9h2v6h-2z",
 library:"M3 4h4v17H3zM9 4h4v17H9zM14 5l3.800-1L22 20l-3.800 1z",
 services:"M10 2h4l1 4 4-1 2 4-3 3 3 3-2 4-4-1-1 4h-4l-1-4-4 1-2-4 3-3-3-3 2-4 4 1zM12 9a3 3 0 100 6 3 3 0 000-6z",
 home:"M12 3l10 9h-3v9h-5v-6h-4v6H5v-9H2z",
 bell:"M12 2a7 7 0 017 7v6l2 3H3l2-3V9a7 7 0 017-7zM9 20h6a3 3 0 01-6 0z",
 user:"M12 12a5 5 0 100-10 5 5 0 000 10zM3 21c0-8 18-8 18 0z",
 more:"M4 6h4v4H4zM10 6h4v4h-4zM16 6h4v4h-4zM4 14h4v4H4zM10 14h4v4h-4zM16 14h4v4h-4z"
};
const tCss = document.createElement("style");
tCss.textContent = `
html body{background:#f3f1fc!important}
body .bn{display:none!important}
html body #app .btn{background:${T_C}!important;color:#fff!important;border-radius:16px!important}
html body #app .box{background:#fff!important;color:#1d1640!important;border:1px solid #e4defa!important;border-radius:18px!important}
.th{margin:-8px -8px 0;padding:18px 16px 60px;color:#fff;text-align:center;border-radius:0 0 50% 50%/0 0 36px 36px;background:linear-gradient(#3f249ce6,#7c5ce099),url(building.jpg) center/cover,${T_C}}
.th h2{margin:0;color:#fff}
.tu{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:-36px;color:#1d1640}
.tu p{margin:2px 0}
.ta{width:96px;height:96px;flex:none;border-radius:50%;border:4px solid #fff;background:#d9d2f7;display:grid;place-items:center;overflow:hidden;font-size:34px;color:${T_C}}
.ta img{width:100%;height:100%;object-fit:cover}
.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}
.tg button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 4px;border:1px solid #e4defa;border-radius:18px;background:#fff;color:#1d1640;font-weight:700;box-shadow:0 3px 10px #3f249c1a}
.tw{background:${T_C};color:#fff;border-radius:18px;padding:18px;text-align:center}
.tn{position:fixed;bottom:0;left:0;right:0;z-index:50;display:flex;justify-content:space-around;background:#fff;padding:8px;border-radius:22px 22px 0 0;box-shadow:0 -3px 14px #3f249c22}
.tn button{border:0;background:none;color:${T_C};display:flex;flex-direction:column;align-items:center;font-size:12px}
.tn .fi,.tr .fi{width:26px;height:26px}
.tsp{height:90px}
.tr{display:flex;justify-content:space-between;align-items:center;gap:10px}
.tr p{margin:2px 0}
`;
document.head.append(tCss);

const tIc = k => fi(TI[k] || TI.services, T_C);
const tRow = (icon, title, sub, end="") => `<div class="box tr">${tIc(icon)}<div style="flex:1"><b>${esc(title)}</b><p>${esc(sub)}</p></div><b>${esc(end)}</b></div>`;
const tAvatar = () => myAvatar().then(a => { const e = document.querySelector(".ta"); if(e && a) e.innerHTML = `<img src="${esc(a)}" alt="">`; });
const tNone = "<p>لا توجد بيانات بعد.</p>";

function tItems(){
  const boss = ["admin","director"].includes(me.role);
  const keys = (!boss && typeof ROLEVIEW !== "undefined" && ROLEVIEW[me.role]) ||
    [...Object.keys(EXTRA).filter(k => EXTRA[k][2].includes(me.role)), ...Object.keys(MODS).filter(k => boss || MODS[k][3] || MODS[k][2].includes(me.role))];
  return keys.map(k => [k, EXTRA[k] || MODS[k]]).filter(x => x[1]);
}

function tServices(){
  top_("الخدمات");
  const v = document.getElementById("v");
  v.innerHTML = `<div class="tg">${tItems().map(([k,m]) => `<button data-k="${k}">${FI[k] ? fi(FI[k][0], T_C) : tIc(k)}<span>${m[1]}</span></button>`).join("")}</div>`;
  v.querySelectorAll("[data-k]").forEach(b => b.onclick = () => route(b.dataset.k));
}

async function tCourses(){
  top_("مقرراتي");
  const rows = await load("schedule");
  const names = [...new Set(rows.map(x => (x.data||{}).course).filter(Boolean))];
  document.getElementById("v").innerHTML = names.map(c => tRow("courses", c, rows.filter(x => (x.data||{}).course === c).map(x => x.data.day).join("، "))).join("") || tNone;
}

async function tResults(){
  top_("درجاتي");
  const l = (await load("results")).map(x => x.data||{}).filter(d => d.grade != null);
  const hours = l.reduce((s,d) => s + (+d.credits||0), 0);
  const avg = hours ? (l.reduce((s,d) => s + d.grade * d.credits, 0) / hours).toFixed(1) + "%" : "—";
  const letter = g => g>=90?"A+":g>=80?"A":g>=70?"B+":g>=60?"B":g>=50?"C":"F";
  document.getElementById("v").innerHTML = `<div class="tw">معدلك التراكمي<h1 style="color:#fff">🏆 ${avg}</h1></div>` + (l.map(d => tRow("results", d.course, d.grade + " / 100", letter(d.grade))).join("") || tNone);
}

async function tSchedule(){
  top_("جدولي الدراسي");
  const l = (await load("schedule")).map(x => x.data||{});
  document.getElementById("v").innerHTML = DAYS.map(day => { const a = l.filter(d => d.day === day); return a.length ? `<h3>${day}</h3>` + a.map(d => tRow("schedule", d.course, "الساعة " + d.time + " · " + d.room)).join("") : ""; }).join("") || tNone;
}

async function tNotes(){
  top_("الإشعارات");
  const kinds = [["news","إعلان"],["tasks","واجب"],["exams","امتحان"]];
  const all = (await Promise.all(kinds.map(async ([k,t]) => (await load(k)).map(x => ({k, t, x}))))).flat();
  all.sort((a,b) => new Date(b.x.created_at||b.x.id) - new Date(a.x.created_at||a.x.id));
  document.getElementById("v").innerHTML = all.slice(0,30).map(({k,t,x}) => tRow(k === "news" ? "news" : "schedule", (x.data||{}).topic || (x.data||{}).course || x.title, t + " · " + new Date(x.created_at||x.id).toLocaleDateString("ar"))).join("") || tNone;
}

profile = function(){
  top_("صفحتي الشخصية");
  const v = document.getElementById("v");
  v.innerHTML = `<div style="text-align:center"><div class="ta" style="margin:auto">${initial()}</div><h3>${esc(me.full_name||me.username)}</h3><p>${ROLES[me.role]}</p></div>
  ${tRow("user","رقم الطالب", me.username)}
  <label class="btn" style="display:block;text-align:center">تغيير الصورة<input type="file" id="tf" accept="image/*" hidden></label>
  <input id="tp" type="password" placeholder="كلمة المرور الجديدة"><button class="btn" id="tpb">تغيير كلمة المرور</button>
  <button class="btn" id="tset">الإعدادات</button><button class="btn" id="tout">تسجيل الخروج</button>`;
  tAvatar();
  tset.onclick = settings; tout.onclick = logout;
  tpb.onclick = async () => {
    if(!db || tp.value.length < 8) return notify("كلمة المرور 8 أحرف على الأقل","err");
    const {error} = await db.auth.updateUser({password: tp.value});
    notify(error ? "لم يتم التغيير" : "تم تغيير كلمة المرور", error ? "err" : "ok");
    if(!error) tp.value = "";
  };
  tf.onchange = async () => {
    try{
      const img = await createImageBitmap(tf.files[0]), s = Math.min(img.width,img.height), c = document.createElement("canvas");
      c.width = c.height = 160;
      c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,160,160);
      const url = c.toDataURL("image/jpeg",.7);
      if(db && (await db.rpc("u_set_avatar",{a:url})).error) return notify("تعذر حفظ الصورة","err");
      me.avatar = url; profile();
    }catch{ notify("تعذر قراءة الصورة","err"); }
  };
};

home = function(){
  leaveLogin(); document.body.classList.add("uh");
  who.textContent = ROLES[me.role];
  const student = me.role === "student";
  const tiles = student
    ? [["courses","مقرراتي",tCourses],["results","درجاتي",tResults],["schedule","جدولي الدراسي",tSchedule],["services","الخدمات",tServices],["library","المكتبة",() => page("library")],["news","الإعلانات",() => page("news")]]
    : tItems().map(([k,m]) => [k, m[1], () => route(k)]);
  app.innerHTML = `<div class="th"><h2>🎓 جامعتي</h2><small>معاً نحو مستقبل أفضل</small></div>
  <div class="tu"><div><b>${esc(me.full_name||me.username)}</b><p>${ROLES[me.role]}</p></div><div class="ta">${initial()}</div></div>
  <div class="tg">${tiles.map(([k,n],i) => `<button data-i="${i}">${FI[k] && !TI[k] ? fi(FI[k][0], T_C) : tIc(k)}<span>${n}</span></button>`).join("")}</div>
  <div class="tw"><b>مرحباً بك في تطبيق جامعتي</b><p>كل ما تحتاجه في مكان واحد</p></div>
  <section class="gal"></section>
  ${typeof studentFiles === "function" && ["admin","director","affairs"].includes(me.role) ? '<button class="btn" id="tfiles">ملفات الطلاب</button>' : ""}
  <div class="tsp"></div>
  <nav class="tn">${[["home","الرئيسية"],["bell","الإشعارات"],["user","الملف الشخصي"],["more","المزيد"]].map(([k,n]) => `<button data-n="${k}">${tIc(k)}${n}</button>`).join("")}</nav>`;
  app.querySelectorAll(".tg button").forEach(b => b.onclick = () => tiles[b.dataset.i][2]());
  const go = {home: () => scrollTo(0,0), bell: tNotes, user: profile, more: () => drawer(tItems())};
  app.querySelectorAll(".tn button").forEach(b => b.onclick = () => go[b.dataset.n]());
  const f = document.getElementById("tfiles"); if(f) f.onclick = studentFiles;
  if(db && typeof galFill === "function") galFill(app.querySelector(".gal"));
  tAvatar();
};
