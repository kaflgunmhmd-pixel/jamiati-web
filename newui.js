/* الواجهة الداخلية الجديدة. لإلغائها احذف سطرها من index.html */
(() => {
const css = document.createElement("style");
const S = "body.nu:not(.lm)";
css.textContent = `
body.nu:not(.lm){background:#f4f7fd!important;color:#10204a!important;padding-bottom:84px}
${S} header{display:none}
${S} main{padding:0 14px 20px}
${S} h2,${S} h3{color:#10204a}
/* رأس الصفحات الداخلية */
${S} #back{width:auto;background:#06327f;color:#fff;border-radius:12px;margin-top:12px;padding:8px 18px}
${S} #back + h2{margin:8px -14px 14px;padding:16px;text-align:center;color:#fff;background:linear-gradient(135deg,#06327f,#0a55c8);border-radius:0 0 26px 26px}
${S} .box{background:#fff!important;color:#10204a!important;border:1px solid #e3e9f6!important;border-radius:16px;box-shadow:0 3px 10px #0a3f8f12}
${S} input,${S} select,${S} textarea{background:#fff;color:#10204a;border:1px solid #cdd8ee;border-radius:12px}
${S} .btn{background:#0646a8;color:#fff;border-radius:12px}
/* الرئيسية */
${S} .hero{display:grid;grid-template-columns:56px 1fr 44px;align-items:center;gap:8px;margin:0 -14px;padding:18px 14px 70px;background:linear-gradient(135deg,#04276b,#0a55c8)!important;border-radius:0 0 40% 0/0 0 36px 0;color:#fff;text-align:center;min-height:0}
${S} .hero::before,${S} .hero::after{display:none}
${S} .hero .lg{grid-area:1/1/3/2;width:56px;height:56px;margin:0}
${S} .hero h2{grid-area:1/2;color:#fff;margin:0;font-size:22px}
${S} .hero small{grid-area:2/2;color:#dbe7ff;font-size:12px}
${S} .hero .en,${S} .hero .tb{display:none}
${S} #bell{grid-area:1/3/3/4;background:none;border:0;padding:8px}
${S} #bell svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.8}
${S} .pc{display:flex;flex-direction:row-reverse;align-items:center;gap:12px;margin:-52px 0 12px;padding:14px;background:#06327f!important;color:#fff!important;border-radius:20px;position:relative;cursor:pointer}
${S} .pc > div:last-child{flex:1}
${S} .pc b,${S} .pc p{color:#fff!important;margin:2px 0}
${S} .pc .av{width:82px;height:82px;border:3px solid #fff;border-radius:50%;overflow:hidden;flex:none}
${S} .td,${S} .nw{background:#fff!important;color:#10204a!important;border:1px solid #e3e9f6;border-radius:16px;padding:12px;margin:10px 0}
${S} .q{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${S} .q button,${S} .ug .ut{background:#fff!important;color:#10204a!important;border:1px solid #e3e9f6!important;border-radius:16px!important;box-shadow:0 3px 10px #0a3f8f14}
${S} .q button{padding:16px 6px;display:flex;flex-direction:column;align-items:center;gap:8px;font:inherit;font-weight:700}
${S} .q svg{width:42px;height:42px}
${S} .ban{height:130px;margin:12px 0;border-radius:18px;padding:16px;display:flex;flex-direction:column;justify-content:center;color:#fff;background:linear-gradient(to left,#06327fee 30%,#06327f22),url(building.jpg) center/cover,#06327f}
${S} .ban b{font-size:20px}
${S} .ug{margin-top:10px}
${S} .bn{position:fixed;bottom:0;left:0;right:0;background:#fff!important;border-top:1px solid #e3e9f6;border-radius:20px 20px 0 0;z-index:20}
${S} .bn button{color:#6a7593!important;background:none!important}
${S} .bn button.on{color:#0646a8!important;font-weight:700}
/* طالب: الخدمات في قسمها */
${S}.stu:not(.sv) #ug{display:none!important}
${S}.sv .pc,${S}.sv .td,${S}.sv .nw,${S}.sv .q,${S}.sv .ban{display:none}
${S}.sv .hero{padding-bottom:22px}
/* الملف الشخصي */
${S} .av.big{width:120px;height:120px;margin:0 auto 10px;border:4px solid #fff;border-radius:50%;overflow:hidden;box-shadow:0 4px 16px #0a3f8f33}
.inf{display:flex;justify-content:space-between;padding:10px 4px;border-bottom:1px solid #e3e9f6}
`;
document.head.append(css);

const icon = (d, c) => `<svg viewBox="0 0 24 24" style="fill:${c}"><path fill-rule="evenodd" d="${d}"/></svg>`;
const BELL = "M12 22a2 2 0 002-2h-4a2 2 0 002 2zM19 16V11a7 7 0 00-5-6.7V3a2 2 0 00-4 0v1.3A7 7 0 005 11v5l-2 2v1h18v-1z";

const oldHome = home;
home = function(){
  oldHome();
  const b = document.body, hero = document.querySelector(".hero");
  b.classList.add("nu");
  b.classList.remove("sv");
  b.classList.toggle("stu", me.role === "student");

  hero.querySelector("h2").textContent = "جامعتي";
  hero.querySelector("small").textContent = "معاً نحو مستقبل أفضل";
  hero.insertAdjacentHTML("beforeend", `<button id="bell" aria-label="الإعلانات"><svg viewBox="0 0 24 24"><path d="${BELL}"/></svg></button>`);
  document.getElementById("bell").onclick = () => page("news");
  document.querySelector(".pc").onclick = () => profile();

  const nav = document.querySelector(".bn");
  const tab = n => nav.querySelector(`[data-n="${n}"]`);
  const label = (n, d, t) => { tab(n).innerHTML = svg(d) + t; };
  label("n", MODS.news[0], "الأخبار");
  label("a", "M4 7h16M4 12h16M4 17h16", "المزيد");
  nav.append(tab("h"), tab("s"), tab("n"), tab("a"));
  const show = services => {
    b.classList.toggle("sv", services);
    tab("h").classList.toggle("on", !services);
    tab("s").classList.toggle("on", services);
    scrollTo(0, 0);
  };
  tab("h").onclick = () => show(false);
  tab("s").onclick = () => show(true);
  tab("a").onclick = () => document.getElementById("mn").click();

  if(me.role !== "student") return;
  const cards = [
    ["news", "إشعارات جديدة", BELL, "#1668e3"],
    ["schedule", "مواعيد المحاضرات", BELL, "#f5b96b"],
    ["__sv", "الخدمات الطلابية", "M8 11a4 4 0 100-8 4 4 0 000 8zm9 0a3 3 0 100-6 3 3 0 000 6zM1 20c0-9 14-9 14 0zm15 0c0-3-1-5-2-6 4-2 9 0 9 6z", "#0646a8"],
    ["results", "النتائج الأكاديمية", "M3 14h4v7H3zM10 10h4v11h-4zM17 4h4v17h-4z", "#1668e3"]
  ];
  document.getElementById("td").insertAdjacentHTML("beforebegin",
    `<div class="q">${cards.map(c => `<button data-q="${c[0]}">${icon(c[2], c[3])}<span>${c[1]}</span></button>`).join("")}</div>
     <div class="ban"><b>جامعتنا ...</b><span>منارة العلم والمعرفة</span></div>`);
  document.querySelectorAll("[data-q]").forEach(x => x.onclick = () =>
    x.dataset.q === "__sv" ? show(true) : route(x.dataset.q));
};

const oldProfile = profile;
profile = async function(){
  await oldProfile();
  const box = document.querySelector("#v .box");
  if(!box) return;
  box.querySelector("label").insertAdjacentHTML("beforebegin",
    `<div class="inf"><span>الاسم</span><b>${esc(me.full_name || me.username)}</b></div>
     <div class="inf"><span>الرقم الجامعي</span><b>${esc(me.username)}</b></div>`);
};

const oldLogin2 = login;
login = function(){
  document.body.classList.remove("nu", "sv", "stu");
  oldLogin2();
};

Object.assign(EN, {"الأخبار":"News","المزيد":"More","إشعارات جديدة":"Notifications","مواعيد المحاضرات":"Lecture times","الخدمات الطلابية":"Student services","النتائج الأكاديمية":"Results","معاً نحو مستقبل أفضل":"Together for a better future","جامعتنا ...":"Our university","منارة العلم والمعرفة":"A beacon of knowledge","الاسم":"Name"});
})();
