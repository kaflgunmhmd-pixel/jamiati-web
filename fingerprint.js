(function () {
  const bio = () => window.Capacitor?.Plugins?.NativeBiometric;
  const enabled = () => localStorage.getItem('fp') === '1';
  let busy = false;
  let hiddenAt = 0;

  // لون إطار الرسالة العلوية
  const style = document.createElement('style');
  style.textContent = '.toast,.toast.show{background:#0b3fbf!important;border-color:#85b7eb!important;color:#fff!important}.toast b,.toast span,.toast small,.toast p,.toast div{color:#fff!important}';
  document.head.appendChild(style);

  async function verify() {
    if (busy) return false;
    busy = true;
    try {
      await bio().verifyIdentity({
        title: 'تطبيق جامعتي',
        reason: 'تأكيد الهوية',
        useFallback: true
      });
      return true;
    } catch (e) {
      return false;
    } finally {
      busy = false;
    }
  }

  function lock() {
    if (document.getElementById('fp-lock')) return;
    const d = document.createElement('div');
    d.id = 'fp-lock';
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#0b2545;display:flex;align-items:center;justify-content:center';
    const b = document.createElement('button');
    b.textContent = '🔒 افتح بالبصمة';
    b.style.cssText = 'padding:16px 28px;font-size:18px;border-radius:12px;border:0';
    b.onclick = async () => { if (await verify()) d.remove(); };
    d.appendChild(b);
    document.body.appendChild(d);
    b.click();
  }

  const btn = document.createElement('button');
  const label = () => { btn.textContent = enabled() ? '👆 البصمة: مفعّلة' : '👆 البصمة: متوقفة'; };
  btn.style.cssText = 'position:fixed;bottom:100px;right:16px;z-index:99999;padding:10px 16px;border:0;border-radius:30px;background:#0b2545;color:#fff;font-size:14px';
  label();

  window.toggleFingerprint = async function () {
    if (!bio()) return alert('البصمة تعمل في تطبيق APK فقط');
    const r = await bio().isAvailable({ useFallback: true });
    if (!r.isAvailable) return alert('فعّل البصمة أو قفل الشاشة في الهاتف أولاً');
    if (!(await verify())) return;
    localStorage.setItem('fp', enabled() ? '0' : '1');
    label();
  };
  btn.onclick = () => window.toggleFingerprint();
  document.body.appendChild(btn);

  // القفل عند فتح التطبيق
  if (bio() && enabled()) lock();

  // القفل عند الرجوع بعد أكثر من 10 ثوانٍ
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!busy) hiddenAt = Date.now();
    } else {
      if (bio() && enabled() && hiddenAt && Date.now() - hiddenAt > 10000) lock();
      hiddenAt = 0;
    }
  });
})();
