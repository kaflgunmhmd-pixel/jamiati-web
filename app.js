const ROLES={student:"طالب",teacher:"أستاذ",gate:"البوابة",affairs:"الشؤون العلمية",finance:"المالية",library:"المكتبة",director:"المدير",admin:"مدير النظام"};
// [الأيقونة، الاسم، من يضيف، هل يظهر العام للجميع]
const MODS={
 news:["M3 10v4h4l9 5V5l-9 5H3M19 9v6","الإعلانات",["affairs","director"],1],
 lectures:["M3 5h18v12H3zM8 21h8M10 8l5 3-5 3z","المحاضرات أونلاين",["teacher"],1],
 tasks:["M4 20l1-5L16 4l4 4L9 19zM14 6l4 4","الواجبات",["teacher"],1],
 schedule:["M4 6h16v15H4zM4 11h16M8 3v5M16 3v5","الجدول",["affairs"],1],
 results:["M5 21v-8M12 21V4M19 21v-12","النتائج",["affairs"],0],
 attendance:["M4 12l5 6L20 6","الحضور",["teacher","gate"],0],
 gate:["M5 21V4h14v17M3 21h18M15 12v1","البوابة",["gate"],0],
 behaviour:["M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z","السلوك",["gate","affairs"],0],
 finance:["M3 6h18v12H3zM3 10h18M7 15h4","الرسوم",["finance"],0],
 library:["M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4zM12 6v15","المكتبة",["library"],1],
 requests:["M3 6h18v12H3zM3 7l9 7 9-7","الطلبات",["student","affairs"],0]
};
const svg=d=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="100" d="${d}"/></svg>`;
// صفحات خاصة: [الأيقونة، الاسم، الأدوار]
const EXTRA={roster:["M4 5h16v14H4zM4 10h16M9 10v9","قائمة الطلاب",["affairs","admin"]],dash:["M4 20V10M10 20V4M16 20v-7M22 20H2","لوحة المدير",["director","admin"]],users:["M5 21c0-6 14-6 14 0M12 3a4 4 0 100 8 4 4 0 000-8","الحسابات",["admin"]],card:["M3 5h18v14H3zM7 9v6M10 9v6M14 9v6M17 9v6","بطاقتي",["student"]],scan:["M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10","مسح البطاقة",["gate","admin"]],approve:["M9 11a4 4 0 100-8 4 4 0 000 8M3 21c0-8 12-8 12 0M16 11l2 2 4-4","اعتماد الطلاب",["affairs","admin"]]};
const THEMES=[["#0A3FBF","#F5B301"],["#14213D","#FCA311"],["#7A1F2B","#E8B84A"],["#0B5D4E","#F2C14E"],["#2B3A8C","#4FD1C5"],["#4A2574","#FF8FAB"],["#1F2933","#8BD346"],["#06526E","#FF9F1C"],["#5C3A21","#D9B382"]];

const showErr=m=>{const e=document.getElementById("app");if(e)e.innerHTML=`<div class="box"><b>تعذر تشغيل التطبيق</b><p>${String(m).replace(/[<>&]/g,"")}</p><button class="btn" onclick="location.reload()">إعادة المحاولة</button></div>`};
window.addEventListener("error",e=>{const p=document.querySelector("#app p");if(p&&/جاري التحميل/.test(p.textContent))showErr(e.message)});
if(SUPABASE_URL&&SUPABASE_ANON_KEY&&!window.supabase){showErr("تعذر تحميل مكتبة قاعدة البيانات. تحقق من الإنترنت، وجرّب إيقاف VPN ثم أعد المحاولة.");throw new Error("supabase library missing")}
const db = SUPABASE_URL&&SUPABASE_ANON_KEY ? supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
const app=document.getElementById("app"), who=document.getElementById("who");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let me=null;
document.body.classList.add("dk","lit");
{const cols=[null,"#7dd3fc","#f9a8d4","#86efac","#fdba74","#f5c842"];let i=0;
 const bl=document.getElementById("bulb"); if(bl) bl.onclick=()=>{i=(i+1)%cols.length;cols[i]?document.body.style.setProperty("--lamp",cols[i]):document.body.style.removeProperty("--lamp")}}
const EN={"الخدمات":"Services","حسابي":"My account","تغيير الصورة":"Change photo","جدول اليوم":"Today","آخر الأخبار":"Latest news","الرئيسية":"Home","جامعة النيل الأبيض":"White Nile University","تم":"Done","خطأ":"Error","تنبيه":"Notice","نعم":"Yes","إلغاء":"Cancel","واجهة الدخول":"Login screen","المصباح":"Lamp","النيل":"Nile","النجوم":"Stars","الشروق":"Sunrise","بسيطة":"Plain","وضع الألوان":"Color mode","داكن":"Dark","فاتح":"Light","متدرّج":"Gradient","جامعتي": "Jamiati", "جامعة النيل الأبيض": "White Nile University", "تسجيل الدخول": "Login", "الرقم الجامعي": "University number", "كلمة المرور": "Password", "دخول": "Sign in", "نسيت كلمة المرور؟": "Forgot password?", "طالب جديد؟ أنشئ حسابك": "New student? Create account", "رجوع": "Back", "طلب تسجيل": "Registration request", "الاسم الرباعي": "Full name", "بريدك الإلكتروني": "Your email", "كلمة مرور (8 أحرف على الأقل)": "Password (8+ characters)", "إرسال للاعتماد": "Submit for approval", "استعادة كلمة المرور": "Reset password", "البريد المسجل": "Registered email", "أرسل الرمز": "Send code", "الرمز من البريد": "Code from email", "كلمة المرور الجديدة": "New password", "تغيير كلمة المرور": "Change password", "تسجيل الخروج": "Sign out", "الضبط": "Settings", "الألوان": "Colors", "اللغة": "Language", "نموذج التصميم": "Layout", "شكل الأيقونات": "Icon style", "الحركة": "Motion", "الإعلانات": "Announcements", "المحاضرات أونلاين": "Online lectures", "الواجبات": "Assignments", "الجدول": "Schedule", "النتائج": "Results", "الحضور": "Attendance", "البوابة": "Gate", "السلوك": "Behaviour", "الرسوم": "Fees", "المكتبة": "Library", "الطلبات": "Requests", "بطاقتي": "My card", "مسح البطاقة": "Scan card", "اعتماد الطلاب": "Approve students", "الحسابات": "Accounts", "لوحة المدير": "Dashboard", "قائمة الطلاب": "Student roster", "إضافة": "Add", "حفظ": "Save", "اعتماد": "Approve", "حذف": "Delete", "حذف سجلات": "Delete records", "لا توجد بيانات بعد.": "No data yet.", "طالب": "Student", "أستاذ": "Teacher", "الشؤون العلمية": "Academic affairs", "المالية": "Finance", "المدير": "Director", "مدير النظام": "System admin", "في الانتظار": "Pending", "السبت": "Saturday", "الأحد": "Sunday", "الاثنين": "Monday", "الثلاثاء": "Tuesday", "الأربعاء": "Wednesday", "الخميس": "Thursday", "المقرر": "Course", "القاعة": "Room", "الوقت (مثال 8:00 - 10:00)": "Time (e.g. 8:00 - 10:00)", "اليوم": "Day", "الدرجة من 100": "Grade out of 100", "الساعات المعتمدة": "Credit hours", "المبلغ": "Amount", "ملاحظة": "Note", "رسوم مستحقة": "Fees due", "دفعة مسددة": "Payment made", "حاضر": "Present", "غائب": "Absent", "معذور": "Excused", "الحالة": "Status", "التاريخ": "Date", "النوع": "Type", "التفاصيل": "Details", "عنوان الإعلان": "Announcement title", "نص الإعلان": "Announcement text", "بطاقات": "Cards", "قائمة": "List", "جريء": "Bold", "ناعم": "Soft", "إطارات": "Outlined", "دوائر": "Circles", "شريط جانبي": "Side bar", "خطية": "Line", "دائرية ملونة": "Colored circle", "مظللة": "Shaded", "مربعة ملونة": "Colored square", "مضيئة": "Glow", "طفو": "Float", "نبض": "Pulse", "تأرجح": "Swing", "دوران": "Flip", "قفز": "Jump", "بدون": "None", "العربية": "Arabic", "إنذار": "Warning", "مخالفة": "Violation", "سلوك حسن": "Good conduct", "دخول اليوم": "Entries today", "الطلاب المعتمدون": "Approved students", "الموظفون": "Staff", "طلبات بانتظار الاعتماد": "Pending requests", "دخول البوابة اليوم": "Gate entries today", "طلبات الطلاب": "Student requests", "التحقق وسجّل الدخول": "Verify and sign in", "تحقق وسجّل الدخول": "Verify and log entry", "أو اكتب الرقم": "Or type the number", "الرقم الجامعي للطالب": "Student number", "اكتب الرقم": "Type the number"};
let lang=store.get("lang","ar");
const tr=root=>{
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.nodeValue.trim();if(EN[t])n.nodeValue=n.nodeValue.replace(t,EN[t])}
 root.querySelectorAll("[placeholder]").forEach(e=>{const p=e.getAttribute("placeholder");if(EN[p])e.setAttribute("placeholder",EN[p])});
};
if(lang==="en"){
 document.documentElement.lang="en";document.documentElement.dir="ltr";
 let q=0;const ob=new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{ob.disconnect();tr(document.body);ob.observe(document.body,{childList:true,subtree:true});q=0})});
 ob.observe(document.body,{childList:true,subtree:true});tr(document.body);
}
const setLang=l=>{store.set("lang",l);location.reload()};
{const lg=document.getElementById("lg");if(lg){lg.textContent=lang==="en"?"ع":"EN";lg.onclick=()=>setLang(lang==="en"?"ar":"en")}}
const ICON={ok:"M5 12l5 5L20 7",err:"M6 6l12 12M18 6L6 18",info:"M12 7v.01M12 11v6"},TITLE={ok:"تم",err:"خطأ",info:"تنبيه"};
let tt;
const notify=(m,t)=>{
 m=String(m);t=t||(/^(تم|حُفظت)/.test(m)?"ok":/^(لو |استعادة)/.test(m)?"info":"err");
 const old=document.querySelector(".toast");if(old)old.remove();
 const d=document.createElement("div");d.className="toast t-"+t;d.setAttribute("role","status");
 d.innerHTML=`<i><svg viewBox="0 0 24 24"><path d="${ICON[t]}"/></svg></i><div><b>${TITLE[t]}</b><span class="m"></span></div>`;
 d.querySelector(".m").textContent=m;d.onclick=()=>d.remove();
 document.body.append(d);requestAnimationFrame(()=>d.classList.add("show"));
 clearTimeout(tt);tt=setTimeout(()=>d.remove(),3600);
};
window.alert=notify;
const ask=m=>new Promise(ok=>{
 const d=document.createElement("div");d.className="modal";
 d.innerHTML='<div><p></p><div class="row"><button class="btn" id="ay">نعم</button><button class="btn" id="an" style="background:#8884;color:inherit">إلغاء</button></div></div>';
 d.querySelector("p").textContent=m;document.body.append(d);
 d.querySelector("#ay").onclick=()=>{d.remove();ok(true)};d.querySelector("#an").onclick=()=>{d.remove();ok(false)};
});
const fail=m=>{notify(m,"err");const c=document.querySelector(".lcard");if(c){c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake")}};
const libs={};
const lib=s=>libs[s]||(libs[s]=new Promise((ok,no)=>{const e=document.createElement("script");e.src=s;e.onload=ok;e.onerror=()=>no(new Error("lib"));document.head.append(e)}));
const JSB="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js", H5Q="https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");

function theme(i){const [p,a]=THEMES[i]||THEMES[0];document.documentElement.style.setProperty("--p",p);document.documentElement.style.setProperty("--a",a);document.body.style.removeProperty("--lamp");store.set("theme",i)}
theme(store.get("theme",0));
const STYLES={look:["نموذج التصميم",{grid:"بطاقات",list:"قائمة",bold:"جريء",glass:"ناعم",outline:"إطارات",circles:"دوائر",side:"شريط جانبي"}],icon:["شكل الأيقونات",{line:"خطية",circle:"دائرية ملونة",soft:"مظللة",square:"مربعة ملونة",glow:"مضيئة"}],login:["واجهة الدخول",{lamp:"المصباح",nile:"النيل",stars:"النجوم",sunrise:"الشروق",plain:"بسيطة"}],mode:["وضع الألوان",{light:"فاتح",dark:"داكن",aurora:"متدرّج"}],move:["الحركة",{float:"طفو",pulse:"نبض",swing:"تأرجح",flip:"دوران",jump:"قفز",none:"بدون"}]};
for(const k in STYLES){const o=STYLES[k][1],sv=store.get(k,"");document.body.dataset[k]=o[sv]?sv:Object.keys(o)[0]}
if(document.body.dataset.mode==="light")document.body.classList.remove("dk");


function login(){
 document.body.classList.remove("uh");
 who.textContent=db?"جامعة النيل الأبيض":"⚠ الوضع التجريبي: القاعدة غير مربوطة";
 document.body.classList.add("lm","lit","dk");
 app.innerHTML=`${LOGINART[document.body.dataset.login]||LAMP}<div class="box lcard"><h2>تسجيل الدخول</h2>${db?
 `<input id="u" placeholder="الرقم الجامعي"><input id="pw" type="password" placeholder="كلمة المرور">`:
 `<p>وضع تجريبي: اختر دورك</p><select id="r">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`}
 <button class="btn" id="go">دخول</button><button class="btn" id="fg">نسيت كلمة المرور؟</button><button class="btn" id="reg">طالب جديد؟ أنشئ حسابك</button></div>`;
 lampInit();
 reg.onclick=register;
 fg.onclick=forgot;
 go.onclick=async()=>{
  if(!db){const role=r.value;me={role,username:role==="student"?"6784":role};notify("تم تسجيل الدخول","ok");return home()}
  let email=u.value.trim().toLowerCase();
  if(!email.includes("@")) email=(await db.rpc("u_login_email",{uname:email,pw:pw.value})).data;
  if(!email) return fail("كلمة المرور أو الرقم غير صحيح. بعد عدة محاولات انتظر 15 دقيقة");
  const {data,error}=await db.auth.signInWithPassword({email,password:pw.value});
  if(error) return fail("كلمة المرور أو الرقم غير صحيح، أو لا يوجد اتصال");
  const p=await db.from("u_profiles").select("username,role,full_name").eq("id",data.user.id).single();
  if(p.error) return alert("الحساب ليس له صلاحية بعد، راجع مدير النظام");
  if(p.data.role==="pending") return alert("طلبك في انتظار اعتماد الشؤون العلمية");
  me={...p.data,id:data.user.id};home();notify("تم تسجيل الدخول","ok");
 };
}

const DAYSN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],PAST=["#E6E9FB","#E3F0FD","#E1F5EA","#FFEBDD","#DDF5EA","#E9E5FB"];
const route=k=>k==="__set"?settings():k==="__out"?logout():({card,scan,approve,users,dash,roster}[k]||(()=>page(k)))();
const logout=async()=>{if(db)await db.auth.signOut();me=null;login()};
async function myAvatar(){
 if(me.avatar!==undefined) return me.avatar;
 let av=null;
 if(db){try{const r=await db.from("u_profiles").select("avatar").eq("id",me.id).single();av=r.data&&r.data.avatar||null}catch{}}
 else av=store.get("avatar_"+me.username,null);
 return me.avatar=av;
}
const initial=()=>esc(((me.full_name||me.username||"؟")+"")[0]);
function home(){
 leaveLogin();document.body.classList.add("uh");
 const boss=["admin","director"].includes(me.role);
 const mine=Object.entries(MODS).filter(([k,m])=>boss||m[3]||me.role==="student"||m[2].includes(me.role));
 const items=[...Object.entries(EXTRA).filter(([k,m])=>m[2].includes(me.role)),...mine];
 const fn=(me.full_name||me.username||"").split(" ")[0];
 who.textContent=ROLES[me.role]+" | "+me.username;
 app.innerHTML=`<section class="hero"><div class="tb"><button class="ib" id="mn" aria-label="القائمة">${svg("M4 7h16M4 12h16M4 17h16")}</button></div><img class="lg" src="logo.png" alt=""><h2>جامعة النيل الأبيض</h2><p class="en">White Nile University</p><small>معاً .. نحو مستقبل أفضل</small></section>
<section class="pc"><div class="av" id="av">${initial()}</div><div><b>مرحباً بك يا ${esc(fn)}</b><p>${ROLES[me.role]} · ${esc(me.username)}</p></div></section>
<div class="td" id="td">جدول اليوم: ...</div>
<div class="ug" id="ug">${items.map(([k,m],i)=>`<button class="ut" style="background:${PAST[i%6]}" data-k="${k}">${svg(m[0])}<span>${m[1]}</span></button>`).join("")}</div>
<section class="nw" id="nw"><b>آخر الأخبار</b><p>...</p></section>
<nav class="bn"><button class="on" data-n="h">${svg("M3 11l9-8 9 8v10h-6v-6H9v6H3z")}الرئيسية</button><button data-n="s">${svg("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z")}الخدمات</button><button data-n="n">${svg(MODS.news[0])}الإعلانات</button><button data-n="a">${svg("M12 12a4 4 0 100-8 4 4 0 000 8M4 21c0-5 16-5 16 0")}حسابي</button></nav>`;
 app.querySelectorAll(".ut").forEach(t=>t.onclick=()=>route(t.dataset.k));
 mn.onclick=()=>drawer(items);
 app.querySelectorAll(".bn button").forEach(b=>b.onclick=()=>{const n=b.dataset.n;n==="h"?scrollTo(0,0):n==="s"?ug.scrollIntoView({behavior:"smooth"}):n==="n"?page("news"):profile()});
 myAvatar().then(av=>{const e=document.getElementById("av");if(e&&av)e.innerHTML=`<img src="${esc(av)}" alt="">`});
 Promise.all([load("schedule"),load("news")]).then(([s,n])=>{
  if(!document.getElementById("td")) return;
  const day=DAYSN[new Date().getDay()],t=s.filter(x=>(x.data||{}).day===day);
  td.textContent="جدول اليوم: "+day+(t.length?" · "+t.length+" محاضرة · "+(t[0].data.course||"")+" "+(t[0].data.time||""):" · لا توجد محاضرات");
  if(n[0]){const d=n[0].data||{};nw.innerHTML=`<b>آخر الأخبار</b><p>${esc(d.topic||n[0].title)}</p><small>${new Date(n[0].created_at||n[0].id).toLocaleDateString("ar")}</small>`}
  else nw.innerHTML="<b>آخر الأخبار</b><p>لا توجد أخبار بعد</p>";
 });
}
function drawer(items){
 const d=document.createElement("div");d.className="dw";
 d.innerHTML=`<aside><img class="lg" src="logo.png" alt=""><b>جامعة النيل الأبيض</b><small>White Nile University</small>${items.map(([k,m])=>`<button data-k="${k}">${svg(m[0])}${m[1]}</button>`).join("")}<button data-k="__set">${svg("M12 15a3 3 0 100-6 3 3 0 000 6M19 12l2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z")}الضبط</button><button data-k="__out">${svg("M9 4H4v16h5M16 8l4 4-4 4M20 12H9")}تسجيل الخروج</button></aside>`;
 d.onclick=e=>{if(e.target===d){d.remove();return}const b=e.target.closest("button");if(!b)return;d.remove();route(b.dataset.k)};
 document.body.append(d);
}
async function profile(){
 top_("حسابي");
 const av=await myAvatar();
 v.innerHTML=`<div class="box" style="text-align:center"><div class="av big">${av?`<img src="${esc(av)}" alt="">`:initial()}</div><b>${esc(me.full_name||me.username)}</b><p>${ROLES[me.role]} · ${esc(me.username)}</p><label class="btn" style="display:block;text-align:center">تغيير الصورة<input type="file" id="pf" accept="image/*" hidden></label></div><button class="btn" id="ps">الضبط</button><button class="btn" id="po">تسجيل الخروج</button>`;
 ps.onclick=settings;po.onclick=logout;
 pf.onchange=async()=>{
  const f=pf.files[0];if(!f)return;
  try{
   const img=await createImageBitmap(f),s=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=160;
   c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,160,160);
   const url=c.toDataURL("image/jpeg",.7);
   if(db){const {error}=await db.rpc("u_set_avatar",{a:url});if(error)return alert("تعذر حفظ الصورة")}
   else store.set("avatar_"+me.username,url);
   me.avatar=url;profile();alert("تم حفظ الصورة");
  }catch{alert("تعذر قراءة الصورة")}
 };
}

async function load(k){
 if(db){const {data,error}=await db.from("u_records").select("*").eq("module",k).order("id",{ascending:false});if(error){alert("تعذر تحميل البيانات");return[]}return data}
 const m=MODS[k], all=["admin","director",...m[2].filter(x=>x!=="student")].includes(me.role);
 return store.get("records",[]).filter(x=>x.module===k&&(all||x.target===me.username||(m[3]&&x.target==="all")));
}

async function page(k){
 document.body.classList.remove("uh");
 const [icon,name,writers]=MODS[k], rows=await load(k);
 if(FORMS[k]) return formPage(k,rows);
 const can=me.role==="admin"||writers.includes(me.role), st=me.role==="student";
 app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${name}</h2>
 ${can?`<div class="box"><input id="t" placeholder="العنوان"><textarea id="b" placeholder="التفاصيل أو رابط المحاضرة"></textarea>
 ${st?"":`<input id="to" placeholder="رقم الطالب (أو all للجميع)">`}<button class="btn" id="add">إضافة</button></div>`:""}
 ${rows.map(x=>`<div class="box"><b>${esc(x.title)}</b><p>${/^https:\/\/\S+$/.test(x.body)?`<a href="${esc(x.body)}" target="_blank" rel="noopener">افتح الرابط</a>`:esc(x.body)}</p><small>إلى: ${esc(x.target)}</small></div>`).join("")||"<p>لا توجد بيانات بعد.</p>"}`;
 back.onclick=home;
 if(can) add.onclick=async()=>{
  const row={module:k,title:t.value.trim(),body:b.value.trim(),target:st?me.username:to.value.trim()};
  if(!row.title||!row.target) return alert("اكتب العنوان ورقم الطالب أو all");
  if(db){const {error}=await db.from("u_records").insert(row);if(error)return alert("لم يتم الحفظ: تحقق من الصلاحية والاتصال")}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  page(k);
 };
}
const DAYS=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
const FORMS={
 schedule:{f:[["day","اليوم","select",Object.fromEntries(DAYS.map(d=>[d,d]))],["time","الوقت (مثال 8:00 - 10:00)"],["course","المقرر"],["room","القاعة"]]},
 results:{to:1,f:[["course","المقرر"],["grade","الدرجة من 100","number"],["credits","الساعات المعتمدة","number"]]},
 lectures:{f:[["course","المقرر"],["topic","عنوان المحاضرة"],["date","التاريخ","date"],["link","رابط المحاضرة (https://...)"]]},
 tasks:{f:[["course","المقرر"],["topic","عنوان الواجب"],["due","آخر موعد للتسليم","date"],["details","التفاصيل (اختياري)"]]},
 attendance:{to:1,f:[["course","المقرر"],["date","التاريخ","date"],["status","الحالة","select",{p:"حاضر",a:"غائب",e:"معذور"}]]},
 gate:{to:1,f:[["kind","النوع","select",{in:"دخول",out:"خروج"}]]},
 behaviour:{to:1,f:[["kind","النوع","select",{warn:"إنذار",viol:"مخالفة",good:"سلوك حسن"}],["details","التفاصيل"]]},
 news:{f:[["topic","عنوان الإعلان"],["details","نص الإعلان"]]},
 library:{f:[["topic","عنوان الكتاب أو المرجع"],["link","رابط التحميل (https://...)"],["details","وصف مختصر"]]},
 requests:{to:1,f:[["reply","الرد على الطلب"]]},
 requests_s:{f:[["kind","نوع الطلب","select",{cert:"طلب شهادة",defer:"تأجيل دراسة",appeal:"تظلروق",plain:"بسيطة"}],mode:["وضع الألوان",{light:"فاتح",dark:"داكن",aurora:"متدرّج"}],move:["الحركة",{float:"طفو",pulse:"نبض",swing:"تأرجح",flip:"دوران",jump:"قفز",none:"بدون"}]};
for(const k in STYLES){const o=STYLES[k][1],sv=store.get(k,"");document.body.dataset[k]=o[sv]?sv:Object.keys(o)[0]}
if(document.body.dataset.mode==="light")document.body.classList.remove("dk");


function login(){
 document.body.classList.remove("uh");
 who.textContent=db?"جامعة النيل الأبيض":"⚠ الوضع التجريبي: القاعدة غير مربوطة";
 document.body.classList.add("lm","lit","dk");
 app.innerHTML=`${LOGINART[document.body.dataset.login]||LAMP}<div class="box lcard"><h2>تسجيل الدخول</h2>${db?
 `<input id="u" placeholder="الرقم الجامعي"><input id="pw" type="password" placeholder="كلمة المرور">`:
 `<p>وضع تجريبي: اختر دورك</p><select id="r">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`}
 <button class="btn" id="go">دخول</button><button class="btn" id="fg">نسيت كلمة المرور؟</button><button class="btn" id="reg">طالب جديد؟ أنشئ حسابك</button></div>`;
 lampInit();
 reg.onclick=register;
 fg.onclick=forgot;
 go.onclick=async()=>{
  if(!db){const role=r.value;me={role,username:role==="student"?"6784":role};notify("تم تسجيل الدخول","ok");return home()}
  let email=u.value.trim().toLowerCase();
  if(!email.includes("@")) email=(await db.rpc("u_login_email",{uname:email,pw:pw.value})).data;
  if(!email) return fail("كلمة المرور أو الرقم غير صحيح. بعد عدة محاولات انتظر 15 دقيقة");
  const {data,error}=await db.auth.signInWithPassword({email,password:pw.value});
  if(error) return fail("كلمة المرور أو الرقم غير صحيح، أو لا يوجد اتصال");
  const p=await db.from("u_profiles").select("username,role,full_name").eq("id",data.user.id).single();
  if(p.error) return alert("الحساب ليس له صلاحية بعد، راجع مدير النظام");
  if(p.data.role==="pending") return alert("طلبك في انتظار اعتماد الشؤون العلمية");
  me={...p.data,id:data.user.id};home();notify("تم تسجيل الدخول","ok");
 };
}

const DAYSN=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"],PAST=["#E6E9FB","#E3F0FD","#E1F5EA","#FFEBDD","#DDF5EA","#E9E5FB"];
const route=k=>k==="__set"?settings():k==="__out"?logout():({card,scan,approve,users,dash,roster}[k]||(()=>page(k)))();
const logout=async()=>{if(db)await db.auth.signOut();me=null;login()};
async function myAvatar(){
 if(me.avatar!==undefined) return me.avatar;
 let av=null;
 if(db){try{const r=await db.from("u_profiles").select("avatar").eq("id",me.id).single();av=r.data&&r.data.avatar||null}catch{}}
 else av=store.get("avatar_"+me.username,null);
 return me.avatar=av;
}
const initial=()=>esc(((me.full_name||me.username||"؟")+"")[0]);
function home(){
 leaveLogin();document.body.classList.add("uh");
 const boss=["admin","director"].includes(me.role);
 const mine=Object.entries(MODS).filter(([k,m])=>boss||m[3]||me.role==="student"||m[2].includes(me.role));
 const items=[...Object.entries(EXTRA).filter(([k,m])=>m[2].includes(me.role)),...mine];
 const fn=(me.full_name||me.username||"").split(" ")[0];
 who.textContent=ROLES[me.role]+" | "+me.username;
 app.innerHTML=`<section class="hero"><div class="tb"><button class="ib" id="mn" aria-label="القائمة">${svg("M4 7h16M4 12h16M4 17h16")}</button></div><img class="lg" src="logo.png" alt=""><h2>جامعة النيل الأبيض</h2><p class="en">White Nile University</p><small>معاً .. نحو مستقبل أفضل</small></section>
<section class="pc"><div class="av" id="av">${initial()}</div><div><b>مرحباً بك يا ${esc(fn)}</b><p>${ROLES[me.role]} · ${esc(me.username)}</p></div></section>
<div class="td" id="td">جدول اليوم: ...</div>
<div class="ug" id="ug">${items.map(([k,m],i)=>`<button class="ut" style="background:${PAST[i%6]}" data-k="${k}">${svg(m[0])}<span>${m[1]}</span></button>`).join("")}</div>
<section class="nw" id="nw"><b>آخر الأخبار</b><p>...</p></section>
<nav class="bn"><button class="on" data-n="h">${svg("M3 11l9-8 9 8v10h-6v-6H9v6H3z")}الرئيسية</button><button data-n="s">${svg("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z")}الخدمات</button><button data-n="n">${svg(MODS.news[0])}الإعلانات</button><button data-n="a">${svg("M12 12a4 4 0 100-8 4 4 0 000 8M4 21c0-5 16-5 16 0")}حسابي</button></nav>`;
 app.querySelectorAll(".ut").forEach(t=>t.onclick=()=>route(t.dataset.k));
 mn.onclick=()=>drawer(items);
 app.querySelectorAll(".bn button").forEach(b=>b.onclick=()=>{const n=b.dataset.n;n==="h"?scrollTo(0,0):n==="s"?ug.scrollIntoView({behavior:"smooth"}):n==="n"?page("news"):profile()});
 myAvatar().then(av=>{const e=document.getElementById("av");if(e&&av)e.innerHTML=`<img src="${esc(av)}" alt="">`});
 Promise.all([load("schedule"),load("news")]).then(([s,n])=>{
  if(!document.getElementById("td")) return;
  const day=DAYSN[new Date().getDay()],t=s.filter(x=>(x.data||{}).day===day);
  td.textContent="جدول اليوم: "+day+(t.length?" · "+t.length+" محاضرة · "+(t[0].data.course||"")+" "+(t[0].data.time||""):" · لا توجد محاضرات");
  if(n[0]){const d=n[0].data||{};nw.innerHTML=`<b>آخر الأخبار</b><p>${esc(d.topic||n[0].title)}</p><small>${new Date(n[0].created_at||n[0].id).toLocaleDateString("ar")}</small>`}
  else nw.innerHTML="<b>آخر الأخبار</b><p>لا توجد أخبار بعد</p>";
 });
}
function drawer(items){
 const d=document.createElement("div");d.className="dw";
 d.innerHTML=`<aside><img class="lg" src="logo.png" alt=""><b>جامعة النيل الأبيض</b><small>White Nile University</small>${items.map(([k,m])=>`<button data-k="${k}">${svg(m[0])}${m[1]}</button>`).join("")}<button data-k="__set">${svg("M12 15a3 3 0 100-6 3 3 0 000 6M19 12l2-1-2-4-2 1-2-1V5h-4v2l-2 1-2-1-2 4 2 1v2l-2 1 2 4 2-1 2 1v2h4v-2l2-1 2 1 2-4-2-1z")}الضبط</button><button data-k="__out">${svg("M9 4H4v16h5M16 8l4 4-4 4M20 12H9")}تسجيل الخروج</button></aside>`;
 d.onclick=e=>{if(e.target===d){d.remove();return}const b=e.target.closest("button");if(!b)return;d.remove();route(b.dataset.k)};
 document.body.append(d);
}
async function profile(){
 top_("حسابي");
 const av=await myAvatar();
 v.innerHTML=`<div class="box" style="text-align:center"><div class="av big">${av?`<img src="${esc(av)}" alt="">`:initial()}</div><b>${esc(me.full_name||me.username)}</b><p>${ROLES[me.role]} · ${esc(me.username)}</p><label class="btn" style="display:block;text-align:center">تغيير الصورة<input type="file" id="pf" accept="image/*" hidden></label></div><button class="btn" id="ps">الضبط</button><button class="btn" id="po">تسجيل الخروج</button>`;
 ps.onclick=settings;po.onclick=logout;
 pf.onchange=async()=>{
  const f=pf.files[0];if(!f)return;
  try{
   const img=await createImageBitmap(f),s=Math.min(img.width,img.height),c=document.createElement("canvas");c.width=c.height=160;
   c.getContext("2d").drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,160,160);
   const url=c.toDataURL("image/jpeg",.7);
   if(db){const {error}=await db.rpc("u_set_avatar",{a:url});if(error)return alert("تعذر حفظ الصورة")}
   else store.set("avatar_"+me.username,url);
   me.avatar=url;profile();alert("تم حفظ الصورة");
  }catch{alert("تعذر قراءة الصورة")}
 };
}

async function load(k){
 if(db){const {data,error}=await db.from("u_records").select("*").eq("module",k).order("id",{ascending:false});if(error){alert("تعذر تحميل البيانات");return[]}return data}
 const m=MODS[k], all=["admin","director",...m[2].filter(x=>x!=="student")].includes(me.role);
 return store.get("records",[]).filter(x=>x.module===k&&(all||x.target===me.username||(m[3]&&x.target==="all")));
}

async function page(k){
 document.body.classList.remove("uh");
 const [icon,name,writers]=MODS[k], rows=await load(k);
 if(FORMS[k]) return formPage(k,rows);
 const can=me.role==="admin"||writers.includes(me.role), st=me.role==="student";
 app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${name}</h2>
 ${can?`<div class="box"><input id="t" placeholder="العنوان"><textarea id="b" placeholder="التفاصيل أو رابط المحاضرة"></textarea>
 ${st?"":`<input id="to" placeholder="رقم الطالب (أو all للجميع)">`}<button class="btn" id="add">إضافة</button></div>`:""}
 ${rows.map(x=>`<div class="box"><b>${esc(x.title)}</b><p>${/^https:\/\/\S+$/.test(x.body)?`<a href="${esc(x.body)}" target="_blank" rel="noopener">افتح الرابط</a>`:esc(x.body)}</p><small>إلى: ${esc(x.target)}</small></div>`).join("")||"<p>لا توجد بيانات بعد.</p>"}`;
 back.onclick=home;
 if(can) add.onclick=async()=>{
  const row={module:k,title:t.value.trim(),body:b.value.trim(),target:st?me.username:to.value.trim()};
  if(!row.title||!row.target) return alert("اكتب العنوان ورقم الطالب أو all");
  if(db){const {error}=await db.from("u_records").insert(row);if(error)return alert("لم يتم الحفظ: تحقق من الصلاحية والاتصال")}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  page(k);
 };
}
const DAYS=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس"];
const FORMS={
 schedule:{f:[["day","اليوم","select",Object.fromEntries(DAYS.map(d=>[d,d]))],["time","الوقت (مثال 8:00 - 10:00)"],["course","المقرر"],["room","القاعة"]]},
 results:{to:1,f:[["course","المقرر"],["grade","الدرجة من 100","number"],["credits","الساعات المعتمدة","number"]]},
 lectures:{f:[["course","المقرر"],["topic","عنوان المحاضرة"],["date","التاريخ","date"],["link","رابط المحاضرة (https://...)"]]},
 tasks:{f:[["course","المقرر"],["topic","عنوان الواجب"],["due","آخر موعد للتسليم","date"],["details","التفاصيل (اختياري)"]]},
 attendance:{to:1,f:[["course","المقرر"],["date","التاريخ","date"],["status","الحالة","select",{p:"حاضر",a:"غائب",e:"معذور"}]]},
 gate:{to:1,f:[["kind","النوع","select",{in:"دخول",out:"خروج"}]]},
 behaviour:{to:1,f:[["kind","النوع","select",{warn:"إنذار",viol:"مخالفة",good:"سلوك حسن"}],["details","التفاصيل"]]},
 news:{f:[["topic","عنوان الإعلان"],["details","نص الإعلان"]]},
 library:{f:[["topic","عنوان الكتاب أو المرجع"],["link","رابط التحميل (https://...)"],["details","وصف مختصر"]]},
 requests:{to:1,f:[["reply","الرد على الطلب"]]},
 requests_s:{f:[["kind","نوع الطلب","select",{cert:"طلب شهادة",defer:"تأجيل دراسة",appeal:"تظلم",other:"أخرى"}],["details","تفاصيل الطلب"]]},
 finance:{to:1,f:[["kind","النوع","select",{fee:"رسوم مستحقة",pay:"دفعة مسددة"}],["amount","المبلغ","number"],["note","ملاحظة"]]}
};
function formPage(k,rows){
 const [icon,name,writers]=MODS[k], st=me.role==="student", F=k==="requests"&&st?FORMS.requests_s:FORMS[k], can=me.role==="admin"||writers.includes(me.role);
 const d=x=>x.data||{}, n=x=>Number(x)||0;
 const inp=([id,label,type,opts])=>type==="select"?`<select id="f_${id}">${Object.entries(opts).map(([a,b])=>`<option value="${esc(a)}">${esc(b)}</option>`).join("")}</select>`:`<input id="f_${id}" ${type==="number"?'type="number" inputmode="decimal" ':type==="date"?'type="date" ':""}placeholder="${esc(label)}">`;
 let view="";
 if(k==="schedule") view=DAYS.map(day=>{const l=rows.filter(x=>d(x).day===day);return l.length?`<h3>${day}</h3>`+l.map(x=>`<div class="box"><b>${esc(d(x).course)}</b><p>${esc(d(x).time)} · ${esc(d(x).room)}</p></div>`).join(""):""}).join("");
 if(k==="results"){
  const l=rows.filter(x=>d(x).grade!=null), cr=l.reduce((s,x)=>s+n(d(x).credits),0);
  if(st&&cr) view=`<div class="box">المعدل التراكمي (نسبة مئوية موزونة)<div class="big">${(l.reduce((s,x)=>s+n(d(x).grade)*n(d(x).credits),0)/cr).toFixed(1)}%</div>${cr} ساعة معتمدة</div>`;
  view+=l.map(x=>`<div class="box"><b>${esc(d(x).course)}</b><p>${n(d(x).grade)} / 100 · ${n(d(x).credits)} ساعات${st?"":" · الطالب "+esc(x.target)}</p></div>`).join("");
 }
 if(k==="finance"){
  const fee=rows.filter(x=>d(x).kind==="fee").reduce((s,x)=>s+n(d(x).amount),0), paid=rows.filter(x=>d(x).kind==="pay").reduce((s,x)=>s+n(d(x).amount),0);
  if(st) view=`<div class="box">المتبقي<div class="big">${(fee-paid).toLocaleString("ar")}</div><div class="bar"><i style="width:${fee?Math.min(100,paid/fee*100):0}%"></i></div>المسدد ${paid.toLocaleString("ar")} من ${fee.toLocaleString("ar")}</div>`;
  view+=rows.map(x=>`<div class="box"><b>${d(x).kind==="fee"?"رسوم مستحقة":"دفعة مسددة"}: ${n(d(x).amount).toLocaleString("ar")}</b><p>${esc(d(x).note||"")}${st?"":" · الطالب "+esc(x.target)}</p></div>`).join("");
 }
 const lbl=x=>[d(x).course||d(x).topic||d(x).kind||x.title||"",x.target==="all"?"":x.target].filter(Boolean).join(" · ");
 const delList=`<h3>حذف سجلات</h3>`+rows.slice(0,30).map(x=>`<div class="box"><span>${esc(lbl(x))}</span><button class="btn" data-del="${esc(x.id)}">حذف</button></div>`).join("");
 const dt=x=>new Date(x.created_at||x.id).toLocaleDateString("ar");
 if(k==="news") view=[...rows].reverse().map(x=>`<div class="box"><b>${esc(d(x).topic)}</b><p>${esc(d(x).details||"")}</p><small>${dt(x)}</small></div>`).join("");
 if(k==="library") view=rows.map(x=>`<div class="box"><b>${esc(d(x).topic)}</b><p>${esc(d(x).details||"")}</p>${/^https:\/\/\S+$/.test(d(x).link)?`<a class="btn" style="display:block;text-align:center;text-decoration:none" href="${esc(d(x).link)}" target="_blank" rel="noopener">فتح / تحميل</a>`:""}</div>`).join("");
 if(k==="requests") view=rows.map(x=>d(x).reply?`<div class="box"><b>رد الشؤون العلمية</b><p>${esc(d(x).reply)}</p><small>${dt(x)}${st?"":" · الطالب "+esc(x.target)}</small></div>`:`<div class="box"><b>${({cert:"طلب شهادة",defer:"تأجيل دراسة",appeal:"تظلم",other:"أخرى"})[d(x).kind]||"طلب"}</b><p>${esc(d(x).details||"")}</p><small>${dt(x)}${st?"":" · الطالب "+esc(x.target)}</small></div>`).join("");
 if(k==="gate"){
  const at=x=>new Date(d(x).at||x.created_at||Date.now()), today=rows.filter(x=>at(x).toDateString()===new Date().toDateString()).length;
  view=(st?"":`<div class="box">دخول اليوم<div class="big">${today}</div></div>`)+[...rows].sort((a,b)=>at(b)-at(a)).slice(0,60).map(x=>`<div class="box"><b>${d(x).kind==="out"?"خروج":"دخول"}${d(x).name||x.body?" · "+esc(d(x).name||x.body):""}</b><p>${at(x).toLocaleString("ar")}${st?"":" · "+esc(x.target)}</p></div>`).join("");
 }
 if(k==="behaviour") view=rows.map(x=>`<div class="box"><b>${({warn:"إنذار",viol:"مخالفة",good:"سلوك حسن"})[d(x).kind]||""}</b><p>${esc(d(x).details||"")}${st?"":" · الطالب "+esc(x.target)}</p></div>`).join("");
 if(k==="lectures") view=[...rows].sort((a,b)=>String(d(b).date).localeCompare(String(d(a).date))).map(x=>`<div class="box"><b>${esc(d(x).course)}</b><p>${esc(d(x).topic)} · ${esc(d(x).date)}</p>${/^https:\/\/\S+$/.test(d(x).link)?`<a class="btn" style="display:block;text-align:center;text-decoration:none" href="${esc(d(x).link)}" target="_blank" rel="noopener">فتح المحاضرة</a>`:""}</div>`).join("");
 if(k==="tasks") view=[...rows].sort((a,b)=>String(d(a).due).localeCompare(String(d(b).due))).map(x=>{const left=Math.ceil((new Date(d(x).due)-new Date())/864e5);return `<div class="box"><b>${esc(d(x).course)}: ${esc(d(x).topic)}</b><p>${esc(d(x).details||"")}</p><small>التسليم ${esc(d(x).due)} · ${left<0?"انتهى الموعد":left===0?"اليوم":"باقي "+left+" يوم"}</small></div>`}).join("");
 if(k==="attendance"){
  const by={};rows.forEach(x=>{const c=d(x).course;by[c]=by[c]||{p:0,t:0};by[c].t++;if(d(x).status!=="a")by[c].p++});
  if(st) view=Object.entries(by).map(([c,v])=>`<div class="box"><b>${esc(c)}</b><div class="bar"><i style="width:${v.p/v.t*100}%"></i></div>حضور ${v.p} من ${v.t} (${Math.round(v.p/v.t*100)}%)</div>`).join("");
  else view=rows.map(x=>`<div class="box"><b>${esc(d(x).course)}</b><p>${esc(d(x).date)} · ${({p:"حاضر",a:"غائب",e:"معذور"})[d(x).status]||""} · الطالب ${esc(x.target)}</p></div>`).join("");
 }
 app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${name}</h2>${can?`<div class="box">${F.f.map(inp).join("")}${F.to?'<input id="to" placeholder="الرقم الجامعي للطالب">':""}<button class="btn" id="add">إضافة</button></div>`:""}${view||"<p>لا توجد بيانات بعد.</p>"}${can&&rows.length?delList:""}`;
 back.onclick=home;
 app.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{
  if(!await ask("حذف هذا السجل نهائياً؟")) return;
  if(db){const {data,error}=await db.from("u_records").delete().eq("id",b.dataset.del).select();if(error||!data.length)return alert("لم يتم الحذف: لا تملك الصلاحية")}
  else store.set("records",store.get("records",[]).filter(x=>String(x.id)!==b.dataset.del));
  page(k);
 });
 if(can) add.onclick=async()=>{
  const data={};
  for(const [id,label,type] of F.f){const v=document.getElementById("f_"+id).value.trim();data[id]=type==="number"?Number(v):v;if(!["note","details"].includes(id)&&(!v||(type==="number"&&!(data[id]>0||(id==="grade"&&v==="0")))))return alert("أكمل: "+label)}
  if(data.link&&!/^https:\/\/\S+$/.test(data.link)) return alert("الرابط لازم يبدأ بـ https://");
  if(k==="gate") data.at=new Date().toISOString();
  if(data.grade>100) return alert("الدرجة من 100 كحد أقصى");
  const target=F.to?to.value.trim().toLowerCase():(st&&k==="requests"?me.username:"all");
  if(!target) return alert("اكتب الرقم الجامعي");
  const row={module:k,title:String(data.course||data.topic||data.kind||""),body:"",target,data};
  if(db){const {error}=await db.from("u_records").insert(row);if(error)return alert("لم يتم الحفظ: تحقق من الصلاحية")}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  page(k);
 };
}

const motes=Array.from({length:10},(_,i)=>{const cy=120+(i*31)%150;return `<circle class="mote" cx="${(105+(((i*53)%100)-50)*(cy-90)/190).toFixed(1)}" cy="${cy}" r="${i%3?1.4:2}" fill="var(--lamp)" style="animation-delay:${-(i*.7).toFixed(1)}s"/>`}).join("");
const LAMP=`<div class="lampbox"><svg class="lamp" viewBox="0 0 220 300" aria-label="مصباح">
<defs>
<linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".85"/><stop offset=".6" stop-color="var(--lamp)" stop-opacity=".18"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></linearGradient>
<radialGradient id="hl"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".9"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></radialGradient>
<radialGradient id="pool"><stop offset="0" stop-color="var(--lamp)" stop-opacity=".55"/><stop offset="1" stop-color="var(--lamp)" stop-opacity="0"/></radialGradient>
<linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2a33"/><stop offset="1" stop-color="#101014"/></linearGradient>
</defs>
<ellipse class="pool" cx="110" cy="290" rx="105" ry="13" fill="url(#pool)"/>
<polygon class="cone" points="78,92 132,92 214,292 -4,292" fill="url(#lg)"/>
${motes}
<ellipse cx="70" cy="288" rx="46" ry="8" fill="#17171c" class="rim" stroke-width="1.5"/>
<line x1="70" y1="284" x2="60" y2="190" stroke="#2c2c35" stroke-width="7" stroke-linecap="round"/>
<line x1="60" y1="190" x2="105" y2="88" stroke="#2c2c35" stroke-width="7" stroke-linecap="round"/>
<circle cx="60" cy="190" r="7" fill="#17171c" class="rim" stroke-width="2"/>
<g class="head"><path d="M66 92Q105 22 144 92Z" fill="url(#shade)"/><path d="M80 78Q105 40 130 78" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="3"/>
<ellipse cx="105" cy="92" rx="39" ry="7" fill="none" class="rim" stroke-width="2.5"/>
<circle class="halo" cx="105" cy="98" r="50" fill="url(#hl)"/><ellipse class="glow" cx="105" cy="94" rx="18" ry="5" fill="var(--lamp)"/></g>
<g id="cord" role="button" aria-label="اسحب الخيط"><g class="sway"><line x1="128" y1="94" x2="128" y2="150" stroke="#8886" stroke-width="2"/><circle class="knob" cx="128" cy="158" r="7"/></g><circle cx="128" cy="160" r="26" fill="transparent"/></g>
</svg></div><p class="lhint">اسحب الخيط لتغيير الإضاءة</p>`;
const stars=Array.from({length:26},(_,i)=>`<circle cx="${(i*73)%216+2}" cy="${(i*47)%170+4}" r="${i%4?1:1.7}" fill="#fff" opacity="${.5+(i%3)*.2}"/>`).join("");
const ART=b=>`<div class="lampbox"><svg class="art" viewBox="0 0 220 220">${b}</svg></div>`;
const LOGINART={
 nile:ART('<defs><linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a4a"/><stop offset="1" stop-color="#1e6f9f"/></linearGradient></defs><rect width="220" height="220" fill="url(#ng)"/><circle cx="150" cy="72" r="24" fill="var(--lamp)"/><g class="wv"><path d="M-220 150Q-165 130-110 150T0 150T110 150T220 150T330 150V220H-220Z" fill="#fff" opacity=".18"/></g><g class="wv w2"><path d="M-220 176Q-165 156-110 176T0 176T110 176T220 176T330 176V220H-220Z" fill="#fff" opacity=".28"/></g>'),
 stars:ART('<rect width="220" height="220" fill="#070b1f"/>'+stars+'<path d="M128 46a46 46 0 1 0 46 64a36 36 0 1 1-46-64z" fill="var(--lamp)"/>'),
 sunrise:ART('<defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1030"/><stop offset="1" stop-color="#7a3b1d"/></linearGradient></defs><rect width="220" height="220" fill="url(#sg)"/>'+[...Array(9)].map((_,i)=>`<line x1="110" y1="150" x2="110" y2="70" stroke="var(--lamp)" stroke-width="3" opacity=".5" transform="rotate(${-80+i*20} 110 150)"/>`).join("")+'<circle cx="110" cy="150" r="42" fill="var(--lamp)"/><rect y="150" width="220" height="70" fill="#0b0b0e"/>'),
 plain:ART('<rect width="220" height="220" fill="#101014"/><polygon points="110,50 190,88 110,126 30,88" fill="var(--lamp)"/><path d="M62 108v38q48 28 96 0v-38l-48 22z" fill="#fff" opacity=".9"/>')
};
function leaveLogin(){document.body.classList.remove("lm");if(document.body.dataset.mode==="light")document.body.classList.remove("dk")}
function lampInit(){
 const c=document.getElementById("cord"); if(!c) return;
 const cols=["#f5c842","#7dd3fc","#f9a8d4","#86efac","#fdba74"],L=document.querySelector(".lamp");let i=0,y0=null;
 const toggle=()=>{
  i=(i+1)%(cols.length+1);
  const on=i!==cols.length;
  document.body.classList.toggle("lit",on);
  if(on) document.body.style.setProperty("--lamp",cols[i]);
  L.classList.remove("flick","bump");void L.getBoundingClientRect();
  L.classList.add("bump");if(on)L.classList.add("flick");
 };
 c.onpointerdown=e=>{y0=e.clientY;c.setPointerCapture(e.pointerId);c.style.transition="none"};
 c.onpointermove=e=>{if(y0===null)return;c.style.transform=`translateY(${Math.max(0,Math.min(34,(e.clientY-y0)*.5))}px)`};
 c.onpointerup=()=>{if(y0===null)return;y0=null;c.style.transition="";c.style.transform="";toggle()};
 c.onpointercancel=()=>{y0=null;c.style.transition="";c.style.transform=""};
}

const top_=title=>{document.body.classList.remove("uh");app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${title}</h2><div id="v"></div>`;back.onclick=home};

function register(){
 leaveLogin();
 app.innerHTML=`<div class="box"><h2>طلب تسجيل</h2><input id="n" placeholder="الاسم الرباعي"><input id="em" placeholder="الرقم الجامعي"><input id="ml" type="email" placeholder="بريدك الإلكتروني"><input id="np" type="password" placeholder="كلمة مرور (8 أحرف على الأقل)"><button class="btn" id="send">إرسال للاعتماد</button><button class="btn" id="back">رجوع</button></div>`;
 back.onclick=login;
 send.onclick=async()=>{
  const full_name=n.value.trim(), no=em.value.trim().toLowerCase(), email=ml.value.trim().toLowerCase();
  if(!full_name||!/^[a-z0-9-]{3,20}$/.test(no)||!email.includes("@")||np.value.length<8) return alert("أكمل البيانات بصورة صحيحة");
  if(db){const {error}=await db.auth.signUp({email,password:np.value,options:{data:{full_name,uni_no:no}}});if(error)return alert("تعذر التسجيل، تأكد أن رقمك مسجل عند الجامعة، وأنه لم يُسجَّل من قبل");await db.auth.signOut()}
  else if([...store.get("pending",[]),...Object.keys(store.get("students",{})).map(k=>({email:k+"@jamiati.app"}))].some(x=>x.username===no||x.email===no+"@jamiati.app")) return alert("الرقم مسجل من قبل");
  else store.set("pending",[...store.get("pending",[]),{id:Date.now(),full_name,email,username:no}]);
  alert("تم إرسال طلبك. انتظر اعتماد الشؤون العلمية");login();
 };
}

function forgot(){
 leaveLogin();
 if(!db) return alert("استعادة كلمة المرور تعمل بعد ربط قاعدة البيانات");
 app.innerHTML=`<div class="box"><h2>استعادة كلمة المرور</h2><input id="fm" type="email" placeholder="البريد المسجل"><button class="btn" id="sc">أرسل الرمز</button><input id="cd" inputmode="numeric" placeholder="الرمز من البريد"><input id="nw" type="password" placeholder="كلمة المرور الجديدة"><button class="btn" id="sv">تغيير كلمة المرور</button><button class="btn" id="back">رجوع</button></div>`;
 back.onclick=login;
 sc.onclick=async()=>{
  const {error}=await db.auth.resetPasswordForEmail(fm.value.trim());
  alert(error?"تعذر الإرسال، حاول لاحقاً":"لو البريد مسجل، حيصلك رمز");
 };
 sv.onclick=async()=>{
  if(nw.value.length<8) return alert("كلمة المرور 8 أحرف على الأقل");
  const v1=await db.auth.verifyOtp({email:fm.value.trim(),token:cd.value.trim(),type:"recovery"});
  if(v1.error) return alert("الرمز غير صحيح أو انتهت صلاحيته");
  const v2=await db.auth.updateUser({password:nw.value});
  await db.auth.signOut();
  if(v2.error) return alert("لم يتم التغيير، اطلب رمزاً جديداً");
  alert("تم تغيير كلمة المرور");login();
 };
}

async function approve(){
 top_("اعتماد الطلاب");
 const list=db?(await db.from("u_profiles").select("id,full_name,email,username").eq("role","pending")).data||[]:store.get("pending",[]);
 v.innerHTML=list.map((s,i)=>`<div class="box"><b>${esc(s.full_name)}</b><p>الرقم الجامعي: ${esc(s.username)}<br>${esc(s.email)}</p><input id="no${i}" type="hidden" value="${esc(s.username)}">${me.role==="admin"?`<select id="rl${i}">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`:""}<button class="btn" data-i="${i}">اعتماد</button></div>`).join("")||"<p>لا توجد طلبات.</p>";
 v.querySelectorAll("button").forEach(b=>b.onclick=async()=>{
  const s=list[b.dataset.i], no=document.getElementById("no"+b.dataset.i).value.trim();
  if(!/^[A-Za-z0-9-]{3,20}$/.test(no)) return alert("اكتب رقماً جامعياً صحيحاً (أرقام أو حروف إنجليزية)");
  if(db){const {error}=await db.rpc("u_approve2",{uid:s.id,uname:no,newrole:(document.getElementById("rl"+b.dataset.i)||{}).value||"student"});if(error)return alert("لم يتم الاعتماد، ربما الرقم مستخدم")}
  else{const st=store.get("students",{});if(st[no])return alert("الرقم مستخدم");st[no]=s.full_name;store.set("students",st);store.set("pending",list.filter(x=>x.id!==s.id))}
  approve();
 });
}

async function users(){
 top_("الحسابات");
 if(!db){v.innerHTML="<p>تعمل بعد ربط قاعدة البيانات</p>";return}
 const {data}=await db.from("u_profiles").select("id,username,full_name,role").order("role");
 v.innerHTML=(data||[]).map((p,i)=>`<div class="box"><b>${esc(p.full_name||p.username)}</b><p>${esc(p.username||"بلا رقم")}</p><select id="ur${i}">${Object.entries({...ROLES,pending:"في الانتظار"}).map(([k,t])=>`<option value="${k}"${k===p.role?" selected":""}>${t}</option>`).join("")}</select><button class="btn" data-i="${i}">حفظ</button></div>`).join("");
 v.querySelectorAll("button").forEach(b=>b.onclick=async()=>{
  const p=data[b.dataset.i];
  const {error}=await db.rpc("u_set_role",{uid:p.id,newrole:document.getElementById("ur"+b.dataset.i).value});
  alert(error?"لم يتم التغيير (لا يمكنك تعديل حسابك)":"تم الحفظ");
 });
}

async function dash(){
 top_("لوحة المدير");
 let s;
 if(db){s=(await db.rpc("u_stats")).data}
 else{const R=store.get("records",[]),td=new Date().toDateString();s={students:Object.keys(store.get("students",{})).length,staff:0,pending:store.get("pending",[]).length,gate_today:R.filter(x=>x.module==="gate"&&new Date((x.data||{}).at).toDateString()===td).length,requests:R.filter(x=>x.module==="requests").length}}
 if(!s) return v.innerHTML="<p>تعذر تحميل الإحصاءات</p>";
 const T={students:"الطلاب المعتمدون",staff:"الموظفون",pending:"طلبات بانتظار الاعتماد",gate_today:"دخول البوابة اليوم",requests:"طلبات الطلاب"};
 v.innerHTML=Object.entries(T).map(([k,t])=>`<div class="box">${t}<div class="big">${Number(s[k]||0).toLocaleString("ar")}</div></div>`).join("");
}

function roster(){
 top_("قائمة الطلاب المسموح بهم");
 v.innerHTML=`<div class="box"><p>سطر لكل شخص: الرقم ثم فاصلة ثم الاسم الكامل</p><textarea id="rl" rows="8" placeholder="26-11186136,محمد ولي الدين"></textarea><button class="btn" id="rs">حفظ القائمة</button></div>`;
 rs.onclick=async()=>{
  if(!rl.value.trim()) return;
  if(!db){store.set("roster",rl.value);return alert("حُفظت تجريبياً")}
  const {data,error}=await db.rpc("u_roster_add",{lines:rl.value});
  alert(error?"لم تُحفظ القائمة، تحقق من الصيغة":"تم حفظ "+data+" سجل");
  if(!error) rl.value="";
 };
}

function settings(){
 top_("الضبط");
 v.innerHTML='<div class="box"><b>الألوان</b><div class="themes" id="th"></div></div><div class="box" id="st"></div>';
 THEMES.forEach(([p,c],i)=>{const b=document.createElement("button");b.style.background=`linear-gradient(135deg,${p} 50%,${c} 50%)`;b.ariaLabel="ألوان "+(i+1);b.onclick=()=>theme(i);th.append(b)});
 Object.entries(STYLES).forEach(([key,[label,opts]])=>{
  const l=document.createElement("label");
  l.innerHTML=`${label}<select>${Object.entries(opts).map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select>`;
  const s=l.querySelector("select");s.value=document.body.dataset[key];
  s.onchange=()=>{document.body.dataset[key]=s.value;store.set(key,s.value);if(key==="mode")document.body.classList.toggle("dk",s.value!=="light");if(key==="mode")document.documentElement.classList.toggle("d0",s.value!=="light")};
  st.append(l);
 });
 const l=document.createElement("label");
 l.innerHTML='اللغة<select><option value="ar">العربية</option><option value="en">English</option></select>';
 const s=l.querySelector("select");s.value=lang;s.onchange=()=>setLang(s.value);st.append(l);
}

async function card(){
 top_("بطاقتي");
 v.innerHTML=`<div class="box"><b>${esc(me.full_name||"طالب تجريبي")}</b><svg id="bc"></svg></div>`;
 try{await lib(JSB);JsBarcode("#bc",me.username,{format:"CODE128"})}catch{v.innerHTML+="<p>تعذر تحميل الباركود، تحقق من الاتصال</p>"}
}

function scan(){
 top_("مسح البطاقة");
 v.innerHTML=`<div class="box"><p>صوّر باركود البطاقة من قريب وبإضاءة جيدة</p><input type="file" id="ph" accept="image/*" capture="environment"><input id="man" placeholder="أو اكتب الرقم"><button class="btn" id="chk">تحقق وسجّل الدخول</button><div id="reader" hidden></div><h3 id="res"></h3></div>`;
 ph.onchange=async()=>{
  if(!ph.files[0])return;
  try{await lib(H5Q);man.value=await new Html5Qrcode("reader").scanFile(ph.files[0],false);chk.click()}
  catch{res.textContent="لم أقرأ الباركود، أعد التصوير"}
 };
 chk.onclick=async()=>{
  const no=man.value.trim(); if(!no)return;
  const name=db?(await db.rpc("u_find",{uname:no})).data:store.get("students",{"6784":"طالب تجريبي"})[no];
  if(!name){res.textContent="بطاقة غير معروفة";return}
  const row={module:"gate",title:"in",body:name,target:no,data:{kind:"in",at:new Date().toISOString(),name}};
  if(db){const {error}=await db.from("u_records").insert(row);if(error){res.textContent="لم يتم تسجيل الدخول";return}}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  res.textContent="تم تسجيل دخول: "+name;
 };
}
login();
if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(()=>{});
const FONTS=["Cairo","Tajawal","Almarai","Changa","El Messiri","Amiri","Reem Kufi","IBM Plex Sans Arabic","Noto Kufi Arabic","Readex Pro"];
const fl=document.createElement("link");fl.rel="stylesheet";
fl.href="https://fonts.googleapis.com/css2?"+FONTS.map(f=>"family="+f.replace(/ /g,"+")).join("&")+"&display=swap";
document.head.append(fl);
const fs=document.createElement("style");document.head.append(fs);
const applyFont=f=>{fs.textContent=f?`body,body *{font-family:"${f}",sans-serif!important}`:""};
const applyZoom=z=>{document.body.style.zoom=Math.min(1.1,Number(z)||1)};
applyFont(store.get("font",""));applyZoom(store.get("zoom",1));
Object.assign(EN,{"حجم الخط":"Font size","شكل الخط":"Font style","الافتراضي":"Default"});
const baseSettings=settings;
settings=function(){
 baseSettings();
 const z=store.get("zoom",1),d=document.createElement("div");d.className="box";
 d.innerHTML=`<b>حجم الخط</b><input type="range" min="0.85" max="1.3" step="0.05" value="${z}" style="width:100%">
 <b>شكل الخط</b><select><option value="">الافتراضي</option>${FONTS.map(f=>`<option>${f}</option>`).join("")}</select>
 <p style="text-align:center">مرحباً · Welcome 123</p>`;
 document.getElementById("v").prepend(d);
 const r=d.querySelector("input"),s=d.querySelector("select");
 r.onchange=()=>{store.set("zoom",Number(r.value));applyZoom(r.value)};
 s.value=store.get("font","");
 s.onchange=()=>{store.set("font",s.value);applyFont(s.value)};
};
const person="M12 12a5 5 0 100-10 5 5 0 000 10zM3 21c0-8 18-8 18 0z";
const chart="M3 14h4v7H3zM10 10h4v11h-4zM17 4h4v17h-4z";
const FI={
 news:["M3 10v4h3l2 6h3l-2-6h1l8 4V6l-8 4zM20 9h2v6h-2z","#f57c00"],
 lectures:["M12 3L1 9l11 6 9-5v7h2V9zM5 13v4l7 4 7-4v-4l-7 4z","#4527a0"],
 tasks:["M3 17v4h4L18 10l-4-4zM15 5l4 4 2-2-4-4z","#00838f"],
 schedule:["M7 2h2v2h6V2h2v2h4v18H3V4h4zM5 10v10h14V10zM7 12h4v4H7z","#2e7d32"],
 results:[chart,"#00897b"],
 attendance:["M12 2a10 10 0 100 20 10 10 0 000-20zM10 17l-5-5 2-2 3 3 7-7 2 2z","#388e3c"],
 gate:["M5 2h14v18h2v2H3v-2h2zM14 11v3h2v-3z","#6d4c41"],
 behaviour:["M12 2l9 3v6c0 6-4 9-9 11-5-2-9-5-9-11V5z","#c62828"],
 finance:["M2 5h20v14H2zM2 8v3h20V8zM5 14v2h6v-2z","#ad7b00"],
 library:["M2 4c4-1 7 0 9 2v15c-2-2-5-3-9-2zM22 4c-4-1-7 0-9 2v15c2-2 5-3 9-2z","#0d47a1"],
 requests:["M2 5h20v14H2zM4 7v1l8 5 8-5V7l-8 5z","#5e35b1"],
 card:["M2 4h20v16H2zM5 8v8h2V8zM9 8v8h1V8zM12 8v8h3V8zM17 8v8h2V8z","#1565c0"],
 scan:["M3 3h6v2H5v4H3zM15 3h6v6h-2V5h-4zM19 15h2v6h-6v-2h4zM3 15h2v4h4v2H3zM6 11h12v2H6z","#1565c0"],
 users:[person,"#1565c0"],approve:[person,"#2e7d32"],roster:[chart,"#1565c0"],dash:[chart,"#ad1457"]
};
const fi=(d,c)=>`<svg class="fi" viewBox="0 0 24 24" style="fill:${c}"><path fill-rule="evenodd" d="${d}"/></svg>`;
const xs=document.createElement("style");
xs.textContent=`.fi{width:40px;height:40px;flex:none}.fi path{fill:inherit!important;stroke:none!important}
.xdw{position:fixed;inset:0;background:#0008;z-index:99}
.xdw aside{position:absolute;top:0;bottom:0;right:0;width:82%;overflow:auto;background:#fff;color:#14213d;display:flex;flex-direction:column}
.xh{text-align:center;color:#fff;padding:40px 10px 14px;background:linear-gradient(#0a3fbfcc,#0a3fbf55),url(building.jpg) center/cover,#0a3fbf}
.xh img{width:90px;height:90px;border-radius:50%;background:#fff}
.xu{display:flex;gap:10px;align-items:center;padding:12px;border-bottom:1px solid #ddd}
.xu i{width:64px;height:64px;border-radius:50%;background:#f5b301;display:grid;place-items:center;overflow:hidden;font-style:normal;font-size:26px}
.xu i img{width:100%;height:100%;object-fit:cover}
.xdw button{display:flex;gap:14px;align-items:center;width:100%;padding:11px 16px;border:0;border-bottom:1px solid #eee;background:none;color:inherit;font-size:16px}
.xdw .fi{width:28px;height:28px}
.xf{margin-top:auto;background:#0a3fbf;color:#fff;text-align:center;padding:14px;border-top:4px solid #f5b301}`;
document.head.append(xs);
const baseHome=home;
home=function(){
 baseHome();
 document.querySelectorAll(".ut").forEach(t=>{const x=FI[t.dataset.k];if(x)t.querySelector("svg").outerHTML=fi(...x)});
};
drawer=function(items){
 const d=document.createElement("div");d.className="xdw";
 const row=(k,name,ic)=>`<button data-k="${k}">${fi(...ic)}<span>${name}</span></button>`;
 d.innerHTML=`<aside><div class="xh"><img src="logo.png" alt=""><h3>جامعة النيل الأبيض</h3><div>White Nile University</div></div>
 <div class="xu"><i>${initial()}</i><div><b>${esc(me.full_name||"طالب")}</b><br><small>الرقم الجامعي: ${esc(me.username||"—")}</small></div></div>
 ${row("__home","الرئيسية",["M12 3l10 9h-3v9h-5v-6h-4v6H5v-9H2z","#0a3fbf"])}
 ${items.map(([k,m])=>row(k,m[1],FI[k])).join("")}
 ${row("__set","الضبط",["M10 2h4l1 4 4-1 2 4-3 3 3 3-2 4-4-1-1 4h-4l-1-4-4 1-2-4 3-3-3-3 2-4 4 1zM12 9a3 3 0 100 6 3 3 0 000-6z","#455a64"])}
 ${row("__out","تسجيل الخروج",["M3 3h9v2H5v14h7v2H3zM16 7l5 5-5 5v-4H9v-2h7z","#c62828"])}
 <div class="xf"><b>جامعة النيل الأبيض</b><br>بوابتك نحو المستقبل<br><small dir="ltr">Developed by: Mohammed Wali Al-Din</small></div></aside>`;
 d.onclick=e=>{if(e.target===d)return d.remove();const b=e.target.closest("button");if(!b)return;d.remove();b.dataset.k==="__home"?home():route(b.dataset.k)};
 document.body.append(d);
 myAvatar().then(a=>{if(a)d.querySelector(".xu i").innerHTML=`<img src="${esc(a)}" alt="">`});
};
const addLogo=()=>{const c=document.querySelector(".lcard");if(c&&!c.querySelector(".xl"))c.insertAdjacentHTML("afterbegin",'<img class="xl" src="logo.png" alt="" style="display:block;width:100px;height:100px;margin:0 auto;border-radius:50%;background:#fff">')};
new MutationObserver(addLogo).observe(app,{childList:true});addLogo();
/* جدول الامتحانات */
MODS.exams=["M4 6h16v15H4zM4 11h16M8 3v5M16 3v5","جدول الامتحانات",["affairs"],1];
FORMS.exams={f:[["course","المقرر"],["date","التاريخ","date"],["time","الوقت"],["room","القاعة"]]};
FI.exams=["M6 2h9l5 5v15H6zM9 12v2h8v-2zM9 16v2h8v-2z","#c62828"];
EN["جدول الامتحانات"]="Exam schedule";
const baseFormPage=formPage;
formPage=function(k,rows){
 baseFormPage(k,rows);
 if(k!=="exams"||!rows.length) return;
 app.querySelectorAll("p").forEach(p=>{if(p.textContent==="لا توجد بيانات بعد.")p.remove()});
 const today=new Date();today.setHours(0,0,0,0);
 const html=[...rows].sort((a,b)=>String(a.data.date).localeCompare(String(b.data.date))).map(x=>{
  const d=x.data,n=Math.round((new Date(d.date+"T00:00")-today)/864e5);
  return `<div class="box"><b>${esc(d.course)}</b><p>${esc(d.date)} · ${esc(d.time)} · ${esc(d.room)}</p><small>${n<0?"انتهى":n===0?"اليوم":"الأيام المتبقية: "+n}</small></div>`}).join("");
 const h=app.querySelector("h3");
 h?h.insertAdjacentHTML("beforebegin",html):app.insertAdjacentHTML("beforeend",html);
};
/* عرض آخر نسخة محفوظة عند انقطاع الإنترنت */
const baseLoad=load;
load=async function(k){
 if(!db) return baseLoad(k);
 const key="c_"+me.id+"_"+k;
 const {data,error}=await db.from("u_records").select("*").eq("module",k).order("id",{ascending:false});
 if(!error){store.set(key,data);return data}
 const saved=store.get(key,null);
 if(saved){notify("لا يوجد اتصال، تظهر آخر نسخة محفوظة","info");return saved}
 notify("تعذر تحميل البيانات","err");return [];
};
/* التحضير بـ QR */
const QRJS="https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js";
const qrIcon="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3z";
EXTRA.qrshow=[qrIcon,"رمز التحضير",["teacher","admin"]];
EXTRA.qrscan=[qrIcon,"تسجيل حضوري",["student"]];
FI.qrshow=FI.qrscan=[qrIcon,"#00695c"];
EN["رمز التحضير"]="Attendance QR";
EN["تسجيل حضوري"]="Mark my attendance";

function qrShow(){
 top_("رمز التحضير");
 const v=document.getElementById("v");
 v.innerHTML=`<div class="box" style="text-align:center"><input id="qc" placeholder="المقرر"><button class="btn" id="qg">عرض الرمز</button><div id="qb" style="display:none;background:#fff;padding:14px;margin:12px auto;width:268px"></div><p id="qm"></p></div>`;
 const qc=document.getElementById("qc"),qb=document.getElementById("qb"),qm=document.getElementById("qm");
 document.getElementById("qg").onclick=async()=>{
  const c=qc.value.trim();if(!c) return notify("اكتب اسم المقرر","err");
  try{
   await lib(QRJS);
   const {data,error}=await db.rpc("u_qr_start",{c});
   if(error) return notify("تعذر إنشاء الرمز","err");
   qb.innerHTML="";qb.style.display="block";
   new QRCode(qb,{text:data,width:240,height:240});
   qm.textContent="الرمز صالح لمدة دقيقتين";
  }catch{notify("تحقق من الإنترنت","err")}
 };
}

function qrScan(){
 top_("تسجيل حضوري");
 const v=document.getElementById("v");
 v.innerHTML=`<div class="box"><p>صوّر الرمز المعروض في القاعة</p><input type="file" id="qf" accept="image/*" capture="environment"><div id="reader" hidden></div></div>`;
 const qf=document.getElementById("qf");
 qf.onchange=async()=>{
  if(!qf.files[0]) return;
  try{
   await lib(H5Q);
   const k=await new Html5Qrcode("reader").scanFile(qf.files[0],false);
   const {data,error}=await db.rpc("u_qr_attend",{k});
   if(error) notify("الرمز منتهي أو غير صحيح","err");
   else notify("تم تسجيل حضورك في "+data,"ok");
  }catch{notify("لم أقرأ الرمز، أعد التصوير","err")}
  qf.value="";
 };
}

const basePage=page;
page=async function(k){
 if(k==="qrshow") return qrShow();
 if(k==="qrscan") return qrScan();
 return basePage(k);
};
/* تأثير الضغط + أشكال الأيقونات + شاشة الدخول */
STYLES.press=["تأثير الضغط",{water:"موجة ماء",push:"ضغطة للداخل",glow:"توهج",bounce:"ارتداد",none:"بدون"}];
document.body.dataset.press=store.get("press","water");
STYLES.icon[1].line="ملونة (الأصلية)";

const ux=document.createElement("style");
ux.textContent=`
.ug,.ut,.bn{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.ut{position:relative;overflow:hidden;transition:transform .15s,box-shadow .2s}
.rip{position:absolute;border-radius:50%;background:#0a3fbf55;pointer-events:none;animation:rip .6s ease-out forwards}
@keyframes rip{from{transform:scale(0)}to{transform:scale(2.5);opacity:0}}
[data-press=push] .ut:active{transform:scale(.9)}
[data-press=glow] .ut:active{box-shadow:0 0 0 4px var(--a),0 0 24px var(--a)}
[data-press=bounce] .ut:active{transform:translateY(-10px) scale(1.06)}

[data-look=list] .ug{grid-template-columns:1fr!important}
[data-look=list] .ut{flex-direction:row!important;justify-content:flex-start!important;gap:14px;min-height:0!important;aspect-ratio:auto!important;padding:14px!important}
[data-look=bold] .ut{background:var(--p)!important;color:#fff!important;border-radius:28px 6px!important;border-bottom:5px solid var(--a)!important}
[data-look=bold] .ut .fi{fill:#fff!important}
[data-look=glass] .ut{border-radius:30px!important;box-shadow:0 8px 20px #0003}
[data-look=outline] .ut{background:none!important;border:2px solid var(--a)!important;border-radius:10px!important}
[data-look=circles] .ut{border-radius:50%!important;aspect-ratio:1;min-height:0!important;padding:6px!important;font-size:13px!important;justify-content:center!important}
[data-look=side] .ut{border-radius:6px!important;border-inline-start:8px solid var(--a)!important}

[data-icon=circle] .ut .fi,[data-icon=square] .ut .fi,[data-icon=soft] .ut .fi{width:52px;height:52px;padding:11px}
[data-icon=circle] .ut .fi{background:var(--a);fill:#14213d!important;border-radius:50%}
[data-icon=square] .ut .fi{background:var(--p);fill:#fff!important;border-radius:14px}
[data-icon=soft] .ut .fi{background:#fff;border-radius:18px;box-shadow:0 2px 8px #0002}
[data-icon=glow] .ut .fi{filter:drop-shadow(0 0 7px var(--a))}

body.lm{height:100dvh;overflow:hidden}
body.lm main{height:100dvh;overflow:auto;padding:8px 16px}
body.lm .lampbox svg{height:24dvh}
body.lm .lhint{font-size:11px;margin:0}
body.lm .lcard{padding:10px 14px;margin:0}
body.lm .lcard .xl{width:52px!important;height:52px!important}
body.lm .lcard h2{font-size:18px}
body.lm .lcard input,body.lm .lcard .btn{padding:7px;margin-top:6px}
`;
document.head.append(ux);

document.addEventListener("pointerdown",e=>{
 const t=e.target.closest&&e.target.closest(".ut");
 if(!t||document.body.dataset.press!=="water") return;
 const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement("span");
 d.className="rip";
 d.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;
 t.append(d);setTimeout(()=>d.remove(),600);
});
/* إصلاح تسجيل الدخول من أول ضغطة */
const oldLogin = login;
function fixLogin(){
  const b = document.getElementById("go");
  if(!db || !b) return;
  const u = document.getElementById("u"), pw = document.getElementById("pw");
  // منع تحرك الزر عند إغلاق لوحة المفاتيح
  b.onmousedown = e => e.preventDefault();
  // إعادة المحاولة مرة واحدة عند ضعف الشبكة
  const net = async f => {
    let r = await f();
    if(r.error && (!r.status || r.error.name === "AuthRetryableFetchError")) r = await f();
    return r;
  };
  const enter = async () => {
    const name = u.value.trim().toLowerCase(), pass = pw.value;
    if(!name || !pass) return fail("اكتب الرقم وكلمة المرور");
    let email = name;
    if(!email.includes("@")){
      const r = await net(() => db.rpc("u_login_email", {uname: name, pw: pass}));
      if(r.error) return fail("تعذر الاتصال، حاول مرة أخرى");
      email = r.data;
    }
    if(!email) return fail("كلمة المرور أو الرقم غير صحيح. بعد عدة محاولات انتظر 15 دقيقة");
    const {data, error} = await net(() => db.auth.signInWithPassword({email, password: pass}));
    if(error) return fail("كلمة المرور أو الرقم غير صحيح، أو لا يوجد اتصال");
    const p = await net(() => db.from("u_profiles").select("username,role,full_name").eq("id", data.user.id).single());
    if(p.error) return fail("تعذر قراءة الحساب، حاول مرة أخرى أو راجع مدير النظام");
    if(p.data.role === "pending") return fail("طلبك في انتظار اعتماد الشؤون العلمية");
    me = {...p.data, id: data.user.id};
    document.activeElement.blur();
    home();
    notify("تم تسجيل الدخول", "ok");
  };
  b.onclick = async () => {
    if(b.disabled) return;
    b.disabled = true;
    b.textContent = "جاري الدخول...";
    try { await enter(); }
    catch { fail("تعذر الاتصال، حاول مرة أخرى"); }
    finally { b.disabled = false; b.textContent = "دخول"; }
  };
}
login = function(){ oldLogin(); fixLogin(); };
fixLogin();
/* واجهة خاصة لكل دور */
const ROLEVIEW = {
  teacher: ["lectures","tasks","qrshow","attendance","schedule","exams","news"],
  affairs: ["approve","roster","results","schedule","exams","requests","behaviour","news"],
  gate:    ["scan","gate","attendance","behaviour","news"],
  finance: ["finance","news"],
  library: ["library","news"]
};
const roleBaseHome = home;
home = function(){
  roleBaseHome();
  const list = ROLEVIEW[me.role];
  if(!list) return;
  const grid = document.getElementById("ug");
  const tiles = {};
  grid.querySelectorAll(".ut").forEach(t => { tiles[t.dataset.k] = t; t.remove(); });
  list.forEach(k => { if(tiles[k]) grid.append(tiles[k]); });
  const items = list.filter(k => tiles[k]).map(k => [k, EXTRA[k] || MODS[k]]);
  document.getElementById("mn").onclick = () => drawer(items);
  const s = document.querySelector(".hero small");
  if(s) s.textContent = "واجهة " + ROLES[me.role];
};
/* فتح الصفحة من الأعلى + إصلاح حقل التاريخ */
new MutationObserver(() => {
  scrollTo(0, 0);
  app.querySelectorAll('input[type="date"]').forEach(i => {
    if(i.dataset.fixed) return;
    i.dataset.fixed = "1";
    i.style.direction = "ltr";
    i.style.textAlign = "right";
    i.insertAdjacentHTML("beforebegin",
      `<small style="display:block;margin-top:8px">${esc(i.placeholder)}</small>`);
  });
}).observe(app, {childList: true});
/* شكل الرسالة: أبيض دائري */
const toastWhite = document.createElement("style");
toastWhite.textContent = `
html body .toast{background:#fff!important;color:#14213d!important;border:2px solid #e3e6ee!important;border-radius:40px!important}
html body .toast i{background:var(--tc)!important;border-radius:50%!important}
html body .toast svg{stroke:#fff!important}
html body .toast b{color:var(--tc)!important}
html body .toast .m{color:#14213d!important}
html body .toast::after{background:var(--tc)!important;left:40px!important;right:40px!important}
`;
document.head.append(toastWhite);
/* الخط كحلي والتنبيه أحمر */
const toastRed = document.createElement("style");
toastRed.textContent = `
html body .toast.t-info, html body .toast.t-err{--tc:#c62828!important}
html body .toast .m{color:#14213d!important}
`;
document.head.append(toastRed);
/* خلفية بيضاء وخط أسود */
const toastFinal = document.createElement("style");
toastFinal.textContent = `
html body div.toast.toast{background:#fff!important;color:#000!important;border:2px solid #ddd!important}
html body div.toast.toast .m{color:#000!important}
`;
document.head.append(toastFinal);
/* فصل أيقونات الطالب عن البواب */
ROLEVIEW.student = ["card","qrscan","schedule","exams","lectures","tasks","results","attendance","behaviour","finance","library","requests","news"];
ROLEVIEW.gate = ["scan","gate","news"];
const splitHome = home;
home = function(){
  splitHome();
  const td = document.getElementById("td");
  if(td && ["gate","finance","library"].includes(me.role)) td.style.display = "none";
};
/* تحميل الخط المختار فقط */
const fontUrl = f => "https://fonts.googleapis.com/css2?" + [...new Set(["Tajawal", f || "Tajawal"])].map(x => "family=" + x.replace(/ /g,"+")).join("&") + "&display=swap";
fl.href = fontUrl(store.get("font",""));
document.addEventListener("change", e => {
  if(FONTS.includes(e.target.value)) fl.href = fontUrl(e.target.value);
});
/* فتح تفاصيل بطاقات لوحة المدير */
const countDash = dash;
dash = async function(){
  await countDash();
  const box = document.getElementById("v");
  if(!db || !box) return;
  const keys = ["students","staff","pending","gate_today","requests"];
  box.querySelectorAll(".box").forEach((b, i) => {
    b.insertAdjacentHTML("beforeend", "<small>اضغط لعرض التفاصيل</small>");
    b.onclick = () => dashList(keys[i], b.firstChild.textContent);
  });
};
async function dashList(key, title){
  top_(title);
  document.getElementById("back").onclick = dash;
  const box = document.getElementById("v");
  box.innerHTML = "<p>جاري التحميل...</p>";
  let q;
  if(key === "gate_today" || key === "requests"){
    q = db.from("u_records").select("*").eq("module", key === "requests" ? "requests" : "gate").order("id", {ascending:false});
    if(key === "gate_today") q = q.gte("data->>at", new Date(new Date().setHours(0,0,0,0)).toISOString());
  } else {
    q = db.from("u_profiles").select("username,full_name,role");
    if(key === "staff") q = q.not("role", "in", "(student,pending)");
    else q = q.eq("role", key === "students" ? "student" : "pending");
  }
  const {data, error} = await q;
  if(error){ box.innerHTML = "<p>تعذر تحميل التفاصيل</p>"; return; }
  box.innerHTML = data.map(x => {
    const d = x.data || {};
    const name = x.full_name || d.name || d.details || d.reply || x.title || "";
    const info = x.role ? (x.username || "") + " · " + (ROLES[x.role] || "في الانتظار")
      : (x.target || "") + (d.at ? " · " + new Date(d.at).toLocaleTimeString("ar") : "");
    return `<div class="box"><b>${esc(name)}</b><p>${esc(info)}</p></div>`;
  }).join("") || "<p>لا توجد بيانات.</p>";
}
/* فتح تفاصيل بطاقات لوحة المدير */
const countDash = dash;
dash = async function(){
  await countDash();
  const box = document.getElementById("v");
  if(!db || !box) return;
  const keys = ["students","staff","pending","gate_today","requests"];
  box.querySelectorAll(".box").forEach((b, i) => {
    b.insertAdjacentHTML("beforeend", "<small>اضغط لعرض التفاصيل</small>");
    b.onclick = () => dashList(keys[i], b.firstChild.textContent);
  });
};
async function dashList(key, title){
  top_(title);
  document.getElementById("back").onclick = dash;
  const box = document.getElementById("v");
  box.innerHTML = "<p>جاري التحميل...</p>";
  let q;
  if(key === "gate_today" || key === "requests"){
    q = db.from("u_records").select("*").eq("module", key === "requests" ? "requests" : "gate").order("id", {ascending:false});
    if(key === "gate_today") q = q.gte("data->>at", new Date(new Date().setHours(0,0,0,0)).toISOString());
  } else {
    q = db.from("u_profiles").select("username,full_name,role");
    if(key === "staff") q = q.not("role", "in", "(student,pending)");
    else q = q.eq("role", key === "students" ? "student" : "pending");
  }
  const {data, error} = await q;
  if(error){ box.innerHTML = "<p>تعذر تحميل التفاصيل</p>"; return; }
  box.innerHTML = data.map(x => {
    const d = x.data || {};
    const name = x.full_name || d.name || d.details || d.reply || x.title || "";
    const info = x.role ? (x.username || "") + " · " + (ROLES[x.role] || "في الانتظار")
      : (x.target || "") + (d.at ? " · " + new Date(d.at).toLocaleTimeString("ar") : "");
    return `<div class="box"><b>${esc(name)}</b><p>${esc(info)}</p></div>`;
  }).join("") || "<p>لا توجد بيانات.</p>";
}
