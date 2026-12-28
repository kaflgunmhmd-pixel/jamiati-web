(function () {
  const app = document.getElementById('app');
  if (!app) return;
  let startY = 0, pull = 0, active = false;

  document.documentElement.style.overscrollBehaviorY = 'none';

  // لا نتدخل داخل القوائم والنوافذ العائمة أو شاشة الدخول
  function blocked(el) {
    if (document.querySelector('input[type=password]')) return true;
    for (; el && el !== app; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (s.position === 'fixed') return true;
      if (/auto|scroll/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
    }
    return !el;
  }

  const page = () => app.scrollHeight > app.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(app).overflowY)
    ? app : document.scrollingElement;

  addEventListener('touchstart', e => {
    active = e.touches.length === 1 && !blocked(e.target);
    startY = e.touches[0].clientY;
    pull = 0;
  }, { passive: true });

  addEventListener('touchmove', e => {
    if (!active) return;
    const p = page();
    const y = e.touches[0].clientY;
    const d = y - startY;
    const atTop = p.scrollTop <= 0;
    const atEnd = p.scrollTop + p.clientHeight >= p.scrollHeight - 2;
    if ((atTop && d > 0) || (atEnd && d < 0)) {
      pull = Math.min(120, Math.abs(d));
      app.style.transition = 'none';
      app.style.transformOrigin = d > 0 ? '50% 0' : '50% 100%';
      app.style.transform = 'scaleY(' + (1 + pull / 600) + ')';
    } else {
      startY = y;
      if (pull) { pull = 0; app.style.transform = ''; }
    }
  }, { passive: true });

  function release() {
    active = false;
    if (!pull) return;
    pull = 0;
    app.style.transition = 'transform .5s cubic-bezier(.2,1.8,.4,1)';
    app.style.transform = 'scaleY(1)';
    setTimeout(() => { app.style.transition = ''; app.style.transform = ''; app.style.transformOrigin = ''; }, 520);
  }
  addEventListener('touchend', release);
  addEventListener('touchcancel', release);
})();
