(() => {
  // التقاط اتصال Supabase الذي ينشئه app.js
  let sb;
  const lib = window.supabase;
  window.supabase = { ...lib, createClient: (...args) => (sb = lib.createClient(...args)) };

  const make = (tag, css, text) => {
    const e = document.createElement(tag);
    e.style.cssText = css;
    if (text) e.textContent = text;
    return e;
  };

  const fab = make("button", "position:fixed;bottom:18px;left:18px;z-index:900;width:58px;height:58px;border-radius:50%;border:2px solid #FCA311;background:#14213D;font-size:28px;cursor:pointer", "🤖");
  fab.setAttribute("aria-label", "المساعد الذكي");
  const box = make("div", "position:fixed;inset:0;z-index:950;display:none;flex-direction:column;background:#14213D;color:#fff");
  const head = make("div", "display:flex;justify-content:space-between;align-items:center;padding:14px;border-bottom:2px solid #FCA311");
  const close = make("button", "background:none;border:0;color:#fff;font-size:24px", "✕");
  head.append(make("b", "", "المساعد الذكي"), close);
  const log = make("div", "flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:10px");
  const bar = make("div", "display:flex;gap:8px;padding:10px");
  const input = make("input", "flex:1;min-width:0;padding:12px;border-radius:12px;border:0;font:inherit;background:#fff;color:#111");
  input.placeholder = "اكتب سؤالك…";
  input.maxLength = 1000;
  const send = make("button", "padding:0 18px;border:0;border-radius:12px;background:#FCA311;color:#14213D;font:inherit;font-weight:bold", "إرسال");
  bar.append(input, send);
  box.append(head, log, bar);
  document.body.append(fab, box);

  const say = (text, mine) => {
    const m = make("div", "max-width:85%;padding:10px 14px;border-radius:14px;white-space:pre-wrap;" +
      (mine ? "align-self:flex-start;background:#FCA311;color:#14213D" : "align-self:flex-end;background:#fff2"), text);
    m.dir = "auto";
    log.append(m);
    log.scrollTop = log.scrollHeight;
    return m;
  };

  async function ask() {
    const message = input.value.trim();
    if (!message || send.disabled) return;
    input.value = "";
    say(message, true);
    const wait = say("جاري الكتابة…");
    send.disabled = true;
    try {
      const { data: s } = await sb.auth.getSession();
      if (!s.session) throw new Error("سجّل الدخول أولاً");
      const { data, error } = await sb.functions.invoke("assistant", { body: { message } });
      if (error) {
        const body = await error.context?.json?.().catch(() => null);
        throw new Error(body?.error || body?.message || error.message);
      }
      wait.textContent = data.answer;
    } catch (e) {
      wait.textContent = "⚠️ " + e.message;
    }
    send.disabled = false;
    log.scrollTop = log.scrollHeight;
  }

  fab.onclick = () => {
    box.style.display = "flex";
    if (!log.children.length) say("مرحباً! كيف أساعدك؟");
  };
  close.onclick = () => (box.style.display = "none");
  send.onclick = ask;
  input.onkeydown = (e) => { if (e.key === "Enter") ask(); };
})();
