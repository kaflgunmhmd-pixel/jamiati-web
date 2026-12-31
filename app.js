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
const STYLES={look:["نموذج التصميم",{grid:"بطاقات",list:"قائمة",bold:"جريء",glass:"ناعم",outline:"إطارات",circles:"دوائر",side:"شريط جانبي"}],icon:["شكل الأيقونات",{line:"خطية",circle:"دائرية ملونة",soft:"مظللة",square:"مربعة ملونة",glow:"مضيئة"}],login:["واجهة الدخول",{lamp:"المصباح",nile:"النيل",stars:"النجوم",sunrise:"الش
 /* تطبيق الوضع المحفوظ عند فتح التطبيق */
document.documentElement.classList.toggle("d0", document.body.dataset.mode !== "light");
