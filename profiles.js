/* ملفات الطلاب للإدارة */
async function studentFiles(){
  top_("ملفات الطلاب");
  const v = document.getElementById("v");
  v.innerHTML = "<p>جاري التحميل...</p>";
  const {data, error} = await db.from("u_profiles").select("id,username,full_name,email").eq("role","student").order("full_name");
  if(error){ v.innerHTML = "<p>تعذر تحميل الطلاب</p>"; return; }
  v.innerHTML = '<input id="fq" placeholder="ابحث بالاسم أو الرقم"><div id="fl"></div>';
  const q = v.querySelector("#fq"), list = v.querySelector("#fl");
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    const found = data.filter(x => ((x.full_name||"") + " " + (x.username||"")).toLowerCase().includes(s)).slice(0,50);
    list.innerHTML = found.map((x,i) => `<div class="box" data-i="${i}"><b>${esc(x.full_name||x.username)}</b><p>${esc(x.username)}</p></div>`).join("") || "<p>لا يوجد طالب بهذا البحث</p>";
    list.querySelectorAll("[data-i]").forEach(b => b.onclick = () => studentFile(found[b.dataset.i]));
  };
  q.oninput = draw; draw();
}

async function studentFile(s){
  top_("ملف الطالب");
  document.getElementById("back").onclick = studentFiles;
  const v = document.getElementById("v");
  v.innerHTML = "<p>جاري التحميل...</p>";
  const [a, r] = await Promise.all([
    db.from("u_profiles").select("avatar").eq("id", s.id).single(),
    db.from("u_records").select("*").eq("target", s.username).order("id", {ascending:false})
  ]);
  if(r.error){ v.innerHTML = "<p>تعذر تحميل السجلات</p>"; return; }
  const of = m => r.data.filter(x => x.module === m).map(x => x.data || {});
  const sec = (title, lines) => `<div class="box"><b>${title}</b>${lines.map(l => `<p>${esc(l)}</p>`).join("") || "<p>لا توجد بيانات</p>"}</div>`;
  const att = of("attendance"), fin = of("finance");
  const sum = k => fin.filter(d => d.kind === k).reduce((t,d) => t + (Number(d.amount)||0), 0);
  const av = a.data && a.data.avatar;
  v.innerHTML = `<div class="box" style="text-align:center">${av ? `<img src="${esc(av)}" alt="" style="width:110px;height:110px;border-radius:50%">` : ""}<h3>${esc(s.full_name||s.username)}</h3><p>الرقم الجامعي: ${esc(s.username)}</p><p>${esc(s.email||"")}</p></div>`
    + sec("النتائج", of("results").map(d => `${d.course}: ${d.grade} / 100`))
    + sec("الحضور", att.length ? [`حضر ${att.filter(d => d.status !== "a").length} من ${att.length}`] : [])
    + sec("الرسوم", fin.length ? [`المطلوب: ${sum("fee")}`, `المسدد: ${sum("pay")}`, `المتبقي: ${sum("fee") - sum("pay")}`] : [])
    + sec("السلوك", of("behaviour").map(d => `${({warn:"إنذار",viol:"مخالفة",good:"سلوك حسن"})[d.kind]||""}: ${d.details||""}`))
    + sec("آخر حركات البوابة", of("gate").slice(0,5).map(d => `${d.kind === "out" ? "خروج" : "دخول"} · ${d.at ? new Date(d.at).toLocaleString("ar") : ""}`));
}

const filesHome = home;
home = function(){
  filesHome();
  const card = document.querySelector(".pc");
  if(!db || !card || !["admin","director","affairs"].includes(me.role)) return;
  const b = document.createElement("button");
  b.className = "btn"; b.textContent = "ملفات الطلاب";
  b.style.cssText = "display:block;width:100%;margin:10px 0";
  b.onclick = studentFiles;
  card.after(b);
};
