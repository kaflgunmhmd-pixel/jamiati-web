(function () {
  const bio = () => window.Capacitor?.Plugins?.NativeBiometric;
  const SERVER = 'com.jamiati.app';
  const LIMIT = 30 * 60 * 1000; // 30 دقيقة
  const enabled = () => localStorage.getItem('fp') === '1';
  let busy = false;
  let pending = null; // بيانات آخر دخول (في الذاكرة فقط)

  const style = document.createElement('style');
  style.textContent = '.toast,.toast.show{background:#0b3fbf!important;border-color:#85b7eb!important;color:#fff!important}.toast b,.toast span,.toast small,.toast p,.toast div{color:#fff!important}';
  document.head.appendChild(style);

  const passInput = () => document.querySelector('input[type=password]');
  const loginBtn = () => [...document.querySelectorAll('button')]
    .find(b => /^(دخول|login|sign in)$/i.test(b.textContent.trim()));
  const idInput = () => [...document.querySelectorAll('input')]
    .find(i => i.type !== 'password' && i.type !== 'hidden');

  async function verify() {
    if (busy) return false;
    busy = true;
    try {
      await bio().verifyIdentity({ title: 'تطبيق جامعتي', reason: 'تأكيد الهوية', useFallback: true });
      return true;
    } catch (e) {
      return false;
    } finally {
      busy = false;
    }
  }

  const save = () => bio().setCredentials({ username: pending.u, password: pending.p, server: SERVER });

  window.toggleFingerprint = async function () {
    if (!bio()) return alert('البصمة تعمل في تطبيق APK فقط');
    const r = await bio().isAvailable({ useFallback: true });
    if (!r.isAvailable) return alert('فعّل البصمة أو قفل الشاشة في الهاتف أولاً');
    if (!(await verify())) return;
    if (enabled()) {
      localStorage.setItem('fp', '0');
      await bio().deleteCredentials({ server: SERVER }).catch(() => {});
      alert('تم إيقاف البصمة');
    } else {
      localStorage.setItem('fp', '1');
      if (pending) await save();
      alert(pending ? 'تم تفعيل البصمة' : 'تم التفعيل. سجّل الخروج وادخل بكلمة السر مرة واحدة لحفظها');
    }
    const s = document.getElementById('fp-set');
    if (s) s.remove();
  };

  async function fingerLogin() {
    if (!(await verify())) return;
    try {
      const c = await bio().getCredentials({ server: SERVER });
      const put = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
      put(idInput(), c.username);
      put(passInput(), c.password);
      loginBtn().click();
    } catch (e) {
      alert('ادخل بكلمة السر مرة واحدة أولاً');
    }
  }

  // حفظ بيانات الدخول عند الضغط على «دخول»
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('button');
    if (b && b === loginBtn() && idInput() && passInput()) {
      pending = { u: idInput().value.trim(), p: passInput().value, ok: false };
    }
  }, true);

  function lock() {
    if (document.getElementById('fp-lock')) return;
    const d = document.createElement('div');
    d.id = 'fp-lock';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#0b2545;display:flex;align-items:center;justify-content:center';
    const b = document.createElement('button');
    b.textContent = '🔒 افتح بالبصمة';
    b.style.cssText = 'padding:16px 28px;font-size:18px;border-radius:12px;border:0';
    b.onclick = async () => { if (await verify()) { d.remove(); touch(); } };
    d.appendChild(b);
    document.body.appendChild(d);
    b.click();
  }

  const touch = () => localStorage.setItem('fp-last', String(Date.now()));
  const expired = () => Date.now() - Number(localStorage.getItem('fp-last') || 0) > LIMIT;
  function check() {
    if (!bio() || !enabled() || busy) return;
    if (expired() && !passInput()) lock();
  }

  check();
  ['click', 'touchstart'].forEach(n => document.addEventListener(n, () => {
    check();
    if (!document.getElementById('fp-lock')) touch();
  }, true));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });

  setInterval(() => {
    if (!bio()) return;

    // بعد نجاح الدخول
    const t = document.querySelector('.toast');
    if (pending && !pending.ok && t && t.textContent.includes('تم تسجيل الدخول')) {
      pending.ok = true;
      touch();
      if (enabled()) save();
    }

    // زر الدخول بالبصمة في شاشة الدخول
    const lb = loginBtn();
    if (enabled() && lb && passInput() && !document.getElementById('fp-login')) {
      const b = document.createElement('button');
      b.id = 'fp-login';
      b.type = 'button';
      b.className = lb.className;
      b.textContent = '👆 الدخول بالبصمة';
      b.onclick = fingerLogin;
      lb.after(b);
    }

    // زر التفعيل داخل الإعدادات
    const h = [...document.querySelectorAll('#app h1,#app h2,#app h3')]
      .find(x => /الإعدادات|الضبط|Settings/i.test(x.textContent));
    if (h && !document.getElementById('fp-set')) {
      const b = document.createElement('button');
      b.id = 'fp-set';
      b.type = 'button';
      b.textContent = enabled() ? '👆 إيقاف الدخول بالبصمة' : '👆 تفعيل الدخول بالبصمة';
      b.style.cssText = 'display:block;width:100%;margin:10px 0;padding:14px;border:0;border-radius:14px;background:#0b3fbf;color:#fff;font-size:16px';
      b.onclick = () => window.toggleFingerprint();
      h.after(b);
    }
  }, 700);
})();
