/* معرض صور الجامعة */
const galCss = document.createElement("style");
galCss.textContent = `
.gal{margin:10px 0}
.gal .strip{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}
.gal figure{position:relative;flex:0 0 82%;margin:0;scroll-snap-align:center;border-radius:18px;overflow:hidden}
.gal figure img{display:block;width:100%;height:190px;object-fit:cover}
.gal figcaption{position:absolute;bottom:0;left:0;right:0;padding:24px 12px 8px;color:#fff;font-weight:700;background:linear-gradient(transparent,#000c)}
.gal figure button{position:absolute;top:8px;left:8px;border:0;border-radius:20px;padding:6px 14px;background:#c62828;color:#fff}
`;
document.head.append(galCss);

function galShrink(file){
  return createImageBitmap(file).then(img => {
    const k = Math.min(1, 1000 / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("img")), "image/jpeg", .75));
  });
}

async function galFill(box){
  const boss = ["admin","director"].includes(me.role);
  const {data, error} = await db.from("u_gallery").select("*").order("id", {ascending:false});
  if(error){ box.innerHTML = ""; return; }
  const files = db.storage.from("gallery");
  box.innerHTML = `<div class="strip">${data.map((x,i) =>
    `<figure><img loading="lazy" src="${esc(files.getPublicUrl(x.path).data.publicUrl)}" alt="${esc(x.name)}"><figcaption>${esc(x.name)}</figcaption>${boss ? `<button data-i="${i}">حذف</button>` : ""}</figure>`).join("")}</div>
    ${boss ? `<div class="box"><input class="gn" maxlength="60" placeholder="اسم الصورة"><label class="btn" style="display:block;text-align:center">إضافة صورة<input type="file" accept="image/*" hidden></label></div>` : ""}`;
  if(!boss) return;
  box.querySelectorAll("figure button").forEach(b => b.onclick = async () => {
    const x = data[b.dataset.i];
    if(!await ask("حذف صورة " + x.name + "؟")) return;
    const r = await db.from("u_gallery").delete().eq("id", x.id).select();
    if(r.error || !r.data.length) return notify("لم يتم الحذف", "err");
    await files.remove([x.path]);
    galFill(box);
  });
  const name = box.querySelector(".gn"), pick = box.querySelector("input[type=file]");
  pick.onchange = async () => {
    const f = pick.files[0], title = name.value.trim();
    pick.value = "";
    if(!f) return;
    if(!title) return notify("اكتب اسم الصورة أولاً", "err");
    try{
      const path = Date.now() + ".jpg";
      const up = await files.upload(path, await galShrink(f), {contentType:"image/jpeg"});
      if(up.error) return notify("تعذر رفع الصورة", "err");
      const ins = await db.from("u_gallery").insert({name:title, path});
      if(ins.error){ await files.remove([path]); return notify("لم يتم الحفظ", "err"); }
      notify("تم حفظ الصورة", "ok");
      galFill(box);
    }catch{ notify("تعذر قراءة الصورة أو الاتصال", "err"); }
  };
}

const galHome = home;
home = function(){
  galHome();
  const card = app.querySelector(".pc");
  if(!db || !card) return;
  const box = document.createElement("section");
  box.className = "gal";
  card.before(box);
  galFill(box);
};
const pcBlue = document.createElement("style");
pcBlue.textContent = `
html body .pc{margin-top:12px!important;background:linear-gradient(90deg,#0a3fbf,#22a6d5)!important}
`;
document.head.append(pcBlue);
const coverCss = document.createElement("style");
coverCss.textContent = `
html body .gal{margin-top:0!important}
html body .gal .strip{gap:0;padding-bottom:0;border-radius:0 0 28px 28px}
html body .gal figure{flex:0 0 100%;border-radius:0}
html body .gal figure img{height:300px}
html body .gal figcaption{font-size:22px;padding:60px 18px 16px}
`;
document.head.append(coverCss);
const skyCss = document.createElement("style");
skyCss.textContent = `
html body #app .pc{margin-top:12px!important;background:linear-gradient(90deg,#0284c7,#2dd4bf)!important;border:0!important;border-radius:28px!important}
html body #app .pc b{color:#fff!important}
html body #app .pc p{color:#e6fffb!important;white-space:pre-line;line-height:1.8}
html body #app .pc .av{border:3px solid #fff!important}
`;
document.head.append(skyCss);

const skyHome = home;
home = function(){
  skyHome();
  const b = document.querySelector(".pc b"), p = document.querySelector(".pc p");
  if(!b || !p) return;
  b.textContent = me.full_name || me.username;
  p.textContent = ROLES[me.role] + "\nالرقم الجامعي: " + me.username;
};
const reqPage = formPage;
formPage = function(k, rows){
  reqPage(k, rows);
  if(k !== "requests" || !["admin","affairs"].includes(me.role)) return;
  const boxes = [...app.querySelectorAll(".box")];
  boxes[0].style.display = "none";
  rows.forEach((x, i) => {
    const box = boxes[i + 1];
    if(!box || (x.data || {}).reply) return;
    box.insertAdjacentHTML("beforeend", '<small style="display:block">اضغط للرد</small>');
    box.onclick = () => {
      if(box.querySelector("textarea")) return;
      box.insertAdjacentHTML("beforeend", '<textarea placeholder="اكتب الرد"></textarea><button class="btn">إرسال الرد</button>');
      const t = box.querySelector("textarea"), send = box.querySelector("button");
      t.focus();
      send.onclick = async () => {
        const reply = t.value.trim();
        if(!reply) return notify("اكتب الرد", "err");
        send.disabled = true;
        const {error} = await db.from("u_records").insert({module:"requests", title:"", body:"", target:x.target, data:{reply}});
        if(error){ send.disabled = false; return notify("لم يتم إرسال الرد", "err"); }
        notify("تم إرسال الرد", "ok");
        page("requests");
      };
    };
  });
};
