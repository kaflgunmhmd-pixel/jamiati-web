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
const EXTRA={users:["M5 21c0-6 14-6 14 0M12 3a4 4 0 100 8 4 4 0 000-8","الحسابات",["admin"]],card:["M3 5h18v14H3zM7 9v6M10 9v6M14 9v6M17 9v6","بطاقتي",["student"]],scan:["M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10","مسح البطاقة",["gate","admin"]],approve:["M9 11a4 4 0 100-8 4 4 0 000 8M3 21c0-8 12-8 12 0M16 11l2 2 4-4","اعتماد الطلاب",["affairs","admin"]]};
const THEMES=[["#14213D","#FCA311"],["#7A1F2B","#E8B84A"],["#0B5D4E","#F2C14E"],["#2B3A8C","#4FD1C5"],["#4A2574","#FF8FAB"],["#1F2933","#8BD346"],["#06526E","#FF9F1C"],["#5C3A21","#D9B382"]];

const db = SUPABASE_URL ? supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
const app=document.getElementById("app"), who=document.getElementById("who");
let me=null;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

function theme(i){const [p,a]=THEMES[i]||THEMES[0];document.documentElement.style.setProperty("--p",p);document.documentElement.style.setProperty("--a",a);store.set("theme",i)}
THEMES.forEach(([p,a],i)=>{const b=document.createElement("button");b.style.background=`linear-gradient(135deg,${p} 50%,${a} 50%)`;b.ariaLabel="ألوان "+(i+1);b.onclick=()=>theme(i);document.getElementById("themes").append(b)});
theme(store.get("theme",0));
const STYLES={look:["نموذج التصميم",{grid:"بطاقات",list:"قائمة",bold:"جريء",glass:"ناعم",outline:"إطارات",circles:"دوائر",side:"شريط جانبي"}],icon:["شكل الأيقونات",{line:"خطية",circle:"دائرية ملونة",soft:"مظللة",square:"مربعة ملونة",glow:"مضيئة"}],move:["الحركة",{float:"طفو",pulse:"نبض",swing:"تأرجح",flip:"دوران",jump:"قفز",none:"بدون"}]};
Object.entries(STYLES).forEach(([key,[label,opts]])=>{
 const l=document.createElement("label");
 l.innerHTML=`${label}<select>${Object.entries(opts).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`;
 const s=l.querySelector("select"), saved=store.get(key,"");
 s.value=opts[saved]?saved:Object.keys(opts)[0];
 s.onchange=()=>{document.body.dataset[key]=s.value;store.set(key,s.value)};
 s.onchange();document.getElementById("styles").append(l);
});

function login(){
 who.textContent="جامعة النيل الأبيض";
 app.innerHTML=`<div class="box"><h2>تسجيل الدخول</h2>${db?
 `<input id="u" placeholder="الرقم الجامعي"><input id="pw" type="password" placeholder="كلمة المرور">`:
 `<p>وضع تجريبي: اختر دورك</p><select id="r">${Object.entries(ROLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>`}
 <button class="btn" id="go">دخول</button><button class="btn" id="fg">نسيت كلمة المرور؟</button><button class="btn" id="reg">طالب جديد؟ أنشئ حسابك</button></div>`;
 reg.onclick=register;
 fg.onclick=forgot;
 go.onclick=async()=>{
  if(!db){const role=r.value;me={role,username:role==="student"?"6784":role};return home()}
  let email=u.value.trim().toLowerCase();
  if(!email.includes("@")) email=(await db.rpc("u_login_email",{uname:email,pw:pw.value})).data;
  if(!email) return alert("الرقم أو كلمة المرور غير صحيحة. بعد عدة محاولات انتظر 15 دقيقة");
  const {data,error}=await db.auth.signInWithPassword({email,password:pw.value});
  if(error) return alert("الرقم أو كلمة المرور غير صحيحة، أو لا يوجد اتصال");
  const p=await db.from("u_profiles").select("username,role,full_name").eq("id",data.user.id).single();
  if(p.error) return alert("الحساب ليس له صلاحية بعد، راجع مدير النظام");
  if(p.data.role==="pending") return alert("طلبك في انتظار اعتماد الشؤون العلمية");
  me=p.data;home();
 };
}

function home(){
 who.textContent=ROLES[me.role]+" | "+me.username;
 const boss=["admin","director"].includes(me.role);
 const mine=Object.entries(MODS).filter(([k,m])=>boss||m[3]||me.role==="student"||m[2].includes(me.role));
 app.innerHTML=`<div class="grid">${[...Object.entries(EXTRA).filter(([k,m])=>m[2].includes(me.role)),...mine].map(([k,m])=>`<button class="tile" data-k="${k}">${svg(m[0])}${m[1]}</button>`).join("")}</div><button class="btn" id="out">تسجيل الخروج</button>`;
 app.querySelectorAll(".tile").forEach(t=>t.onclick=()=>({card,scan,approve,users}[t.dataset.k]||(()=>page(t.dataset.k)))());
 out.onclick=async()=>{if(db)await db.auth.signOut();me=null;login()};
}

async function load(k){
 if(db){const {data,error}=await db.from("u_records").select("*").eq("module",k).order("id",{ascending:false});if(error){alert("تعذر تحميل البيانات");return[]}return data}
 const m=MODS[k], all=["admin","director",...m[2].filter(x=>x!=="student")].includes(me.role);
 return store.get("records",[]).filter(x=>x.module===k&&(all||x.target===me.username||(m[3]&&x.target==="all")));
}

async function page(k){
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
 finance:{to:1,f:[["kind","النوع","select",{fee:"رسوم مستحقة",pay:"دفعة مسددة"}],["amount","المبلغ","number"],["note","ملاحظة"]]}
};
function formPage(k,rows){
 const [icon,name,writers]=MODS[k], F=FORMS[k], st=me.role==="student", can=me.role==="admin"||writers.includes(me.role);
 const d=x=>x.data||{}, n=x=>Number(x)||0;
 const inp=([id,label,type,opts])=>type==="select"?`<select id="f_${id}">${Object.entries(opts).map(([a,b])=>`<option value="${esc(a)}">${esc(b)}</option>`).join("")}</select>`:`<input id="f_${id}" ${type==="number"?'type="number" inputmode="decimal" ':""}placeholder="${esc(label)}">`;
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
 app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${name}</h2>${can?`<div class="box">${F.f.map(inp).join("")}${F.to?'<input id="to" placeholder="الرقم الجامعي للطالب">':""}<button class="btn" id="add">إضافة</button></div>`:""}${view||"<p>لا توجد بيانات بعد.</p>"}`;
 back.onclick=home;
 if(can) add.onclick=async()=>{
  const data={};
  for(const [id,label,type] of F.f){const v=document.getElementById("f_"+id).value.trim();data[id]=type==="number"?Number(v):v;if(id!=="note"&&(!v||(type==="number"&&!(data[id]>0||(id==="grade"&&v==="0")))))return alert("أكمل: "+label)}
  if(data.grade>100) return alert("الدرجة من 100 كحد أقصى");
  const target=F.to?to.value.trim().toLowerCase():"all";
  if(!target) return alert("اكتب الرقم الجامعي");
  const row={module:k,title:String(data.course||data.kind||""),body:"",target,data};
  if(db){const {error}=await db.from("u_records").insert(row);if(error)return alert("لم يتم الحفظ: تحقق من الصلاحية")}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  page(k);
 };
}

const top_=title=>{app.innerHTML=`<button class="btn" id="back">رجوع</button><h2>${title}</h2><div id="v"></div>`;back.onclick=home};

function register(){
 app.innerHTML=`<div class="box"><h2>طلب تسجيل</h2><input id="n" placeholder="الاسم الرباعي"><input id="em" placeholder="الرقم الجامعي"><input id="ml" type="email" placeholder="بريدك الإلكتروني"><input id="np" type="password" placeholder="كلمة مرور (8 أحرف على الأقل)"><button class="btn" id="send">إرسال للاعتماد</button><button class="btn" id="back">رجوع</button></div>`;
 back.onclick=login;
 send.onclick=async()=>{
  const full_name=n.value.trim(), no=em.value.trim().toLowerCase(), email=ml.value.trim().toLowerCase();
  if(!full_name||!/^[a-z0-9-]{3,20}$/.test(no)||!email.includes("@")||np.value.length<8) return alert("أكمل البيانات بصورة صحيحة");
  if(db){const {error}=await db.auth.signUp({email,password:np.value,options:{data:{full_name,uni_no:no}}});if(error)return alert("تعذر التسجيل، الرقم أو البريد مسجل من قبل");await db.auth.signOut()}
  else if([...store.get("pending",[]),...Object.keys(store.get("students",{})).map(k=>({email:k+"@jamiati.app"}))].some(x=>x.username===no||x.email===no+"@jamiati.app")) return alert("الرقم مسجل من قبل");
  else store.set("pending",[...store.get("pending",[]),{id:Date.now(),full_name,email,username:no}]);
  alert("تم إرسال طلبك. انتظر اعتماد الشؤون العلمية");login();
 };
}

function forgot(){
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

function card(){
 top_("بطاقتي");
 v.innerHTML=`<div class="box"><b>${esc(me.full_name||"طالب تجريبي")}</b><svg id="bc"></svg></div>`;
 JsBarcode("#bc",me.username,{format:"CODE128"});
}

function scan(){
 top_("مسح البطاقة");
 v.innerHTML=`<div class="box"><p>صوّر باركود البطاقة من قريب وبإضاءة جيدة</p><input type="file" id="ph" accept="image/*" capture="environment"><input id="man" placeholder="أو اكتب الرقم"><button class="btn" id="chk">تحقق وسجّل الدخول</button><div id="reader" hidden></div><h3 id="res"></h3></div>`;
 ph.onchange=async()=>{
  if(!ph.files[0])return;
  try{man.value=await new Html5Qrcode("reader").scanFile(ph.files[0],false);chk.click()}
  catch{res.textContent="لم أقرأ الباركود، أعد التصوير"}
 };
 chk.onclick=async()=>{
  const no=man.value.trim(); if(!no)return;
  const name=db?(await db.rpc("u_find",{uname:no})).data:store.get("students",{"6784":"طالب تجريبي"})[no];
  if(!name){res.textContent="بطاقة غير معروفة";return}
  const row={module:"gate",title:"دخول "+new Date().toLocaleString("ar"),body:name,target:no};
  if(db){const {error}=await db.from("u_records").insert(row);if(error){res.textContent="لم يتم تسجيل الدخول";return}}
  else store.set("records",[{id:Date.now(),...row},...store.get("records",[])]);
  res.textContent="تم تسجيل دخول: "+name;
 };
}
login();
