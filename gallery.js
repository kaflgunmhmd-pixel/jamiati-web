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
