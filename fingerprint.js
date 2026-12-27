(function () {
  const bio = () => window.Capacitor?.Plugins?.NativeBiometric;
  let busy = false;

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
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#0b2545;display:flex;align-items:center;justify-content:center';
    const b = document.createElement('button');
    b.textContent = '🔒 افتح بالبصمة';
    b.style.cssText = 'padding:16px 28px;font-size:18px;border-radius:12px;border:0';
    b.onclick = async () => { if (await verify()) d.remove(); };
    d.appendChild(b);
    document.body.appendChild(d);
    b.click();
  }

  window.toggleFingerprint = async function () {
    if (!bio()) return alert('البصمة تعمل في تطبيق APK فقط');
    const r = await bio().isAvailable({ useFallback: true });
    if (!r.isAvailable) return alert('فعّل البصمة أو قفل الشاشة في الهاتف أولاً');
    if (!(await verify())) return;
    const on = localStorage.getItem('fp') === '1';
    localStorage.setItem('fp', on ? '0' : '1');
    alert(on ? 'تم إيقاف قفل البصمة' : 'تم تفعيل قفل البصمة');
  };

  if (bio() && localStorage.getItem('fp') === '1') lock();
})();
(function () {
  const b = document.createElement('button');
  b.textContent = '👆 البصمة';
  b.style.cssText = 'position:fixed;bottom:16px;left:16px;z-index:99999;padding:12px 18px;border:0;border-radius:30px;background:#0b2545;color:#fff;font-size:16px';
  b.onclick = () => window.toggleFingerprint();
  document.body.appendChild(b);
})();
