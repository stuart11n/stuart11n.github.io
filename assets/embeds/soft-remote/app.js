const singleRemote = new URLSearchParams(location.search).get('remote');
if (singleRemote) {
  document.body.classList.add('single-remote');
  document.querySelectorAll('.slide').forEach((s) => {
    if (s.dataset.remote !== singleRemote) s.remove();
  });
}

const statusEl = document.getElementById('status');
const carousel = document.getElementById('carousel');
const dots = [...document.querySelectorAll('.pager-dot[data-slide]')];
const slides = [...document.querySelectorAll('.slide')];

function setStatus(text, ok) {
  const led = statusEl.querySelector('.ir-led');
  const label = statusEl.querySelector('.status-text');
  if (ok && text === '…') {
    if (label) label.textContent = '';
    if (led) {
      led.hidden = false;
      led.classList.remove('is-on');
      void led.offsetWidth;
      led.classList.add('is-on');
    }
    statusEl.className = 'status tx';
    statusEl.setAttribute('aria-label', 'sending');
    return;
  }
  if (led) {
    led.hidden = true;
    led.classList.remove('is-on');
  }
  if (label) label.textContent = text;
  else statusEl.textContent = text;
  statusEl.className = 'status' + (ok ? '' : ' err');
  statusEl.removeAttribute('aria-label');
}

const HOLD_DELAY_MS = 420;
const HOLD_EVERY_MS = 140;

let demoStatusTimer = 0;

async function sendKey(remote, key, btn) {
  if (btn.dataset.busy === '1') return;
  btn.dataset.busy = '1';
  btn.classList.add('flash');
  setStatus('…', true);
  clearTimeout(demoStatusTimer);
  demoStatusTimer = setTimeout(() => setStatus('', true), 260);
  setTimeout(() => {
    btn.dataset.busy = '';
    btn.classList.remove('flash');
  }, 180);
}

document.querySelectorAll('.key[data-key]').forEach((btn) => {
  const slide = btn.closest('[data-remote]');
  const remote = slide ? slide.dataset.remote : 'rm-d70';
  let holdTimer = 0;
  let repeatTimer = 0;

  const fire = () => sendKey(remote, btn.dataset.key, btn);

  const stopHold = () => {
    clearTimeout(holdTimer);
    clearInterval(repeatTimer);
    holdTimer = 0;
    repeatTimer = 0;
  };

  const startHold = (e) => {
    if (e.isPrimary === false) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    stopHold();
    fire();
    holdTimer = setTimeout(() => {
      fire();
      repeatTimer = setInterval(fire, HOLD_EVERY_MS);
    }, HOLD_DELAY_MS);
    if (btn.setPointerCapture) {
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    }
  };

  btn.addEventListener('pointerdown', startHold);
  btn.addEventListener('pointerup', stopHold);
  btn.addEventListener('pointercancel', stopHold);
  btn.addEventListener('lostpointercapture', stopHold);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
});

function setActiveDot(idx) {
  if (singleRemote) return;
  dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  const active = dots[idx];
  const pager = active && active.parentElement;
  if (active && pager) {
    const target = active.offsetLeft - (pager.clientWidth - active.offsetWidth) / 2;
    pager.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }
  try { localStorage.setItem('dtc-remote-slide', String(idx)); } catch (_) {}
}

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    if (!carousel) return;
    carousel.scrollTo({ left: idx * carousel.clientWidth, behavior: 'smooth' });
  });
});

if (carousel) {
  let scrollTimer = null;
  carousel.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const w = carousel.clientWidth || 1;
      const idx = Math.max(0, Math.min(slides.length - 1, Math.round(carousel.scrollLeft / w)));
      setActiveDot(idx);
    }, 60);
  }, { passive: true });

  if (!singleRemote) {
    try {
      const saved = parseInt(localStorage.getItem('dtc-remote-slide') || '0', 10);
      if (saved > 0 && saved < slides.length) {
        carousel.scrollLeft = saved * carousel.clientWidth;
        setActiveDot(saved);
      }
    } catch (_) {}
  }
}

// Demo mode: keep blaster state online without polling /api/config or /api/ping.
document.body.classList.remove('blaster-down');

(function metalSheen() {
  const root = document.documentElement;
  const clamp = (v) => Math.max(-1, Math.min(1, v));
  const LERP = 0.22;
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;

  const tick = () => {
    x += (tx - x) * LERP;
    y += (ty - y) * LERP;
    root.style.setProperty('--sheen-x', (50 + x * 38).toFixed(1) + '%');
    root.style.setProperty('--sheen-y', (42 + y * 30).toFixed(1) + '%');
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  const fromPoint = (cx, cy) => {
    if (!carousel) return;
    const r = carousel.getBoundingClientRect();
    tx = clamp(((cx - r.left) / (r.width || 1) - 0.5) * 2);
    ty = clamp(((cy - r.top) / (r.height || 1) - 0.5) * 2);
  };

  const fromScroll = () => {
    if (!carousel) return;
    const w = carousel.clientWidth || 1;
    const frac = (carousel.scrollLeft / w) % 1;
    const t = frac > 0.5 ? frac - 1 : frac;
    tx = clamp(t * 4);
  };

  if (carousel) {
    carousel.addEventListener('scroll', fromScroll, { passive: true });
    carousel.addEventListener('pointerdown', (e) => fromPoint(e.clientX, e.clientY));
    carousel.addEventListener('pointermove', (e) => {
      if (e.buttons || e.pressure > 0) fromPoint(e.clientX, e.clientY);
    }, { passive: true });
    carousel.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      if (t) fromPoint(t.clientX, t.clientY);
    }, { passive: true });
    carousel.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (t) fromPoint(t.clientX, t.clientY);
    }, { passive: true });
    fromScroll();
  }
})();

(function swipeHint() {
  const hint = document.getElementById('swipe-hint');
  if (!hint) return;
  if (singleRemote) {
    hint.hidden = true;
    return;
  }
  const dismiss = () => {
    if (hint.classList.contains('is-gone')) return;
    hint.classList.add('is-gone');
    setTimeout(() => { hint.hidden = true; }, 240);
  };
  hint.addEventListener('animationend', (e) => {
    if (e.animationName === 'swipe-hint-fade') hint.hidden = true;
  });
  document.addEventListener('pointerdown', dismiss, { once: true, passive: true });
  document.addEventListener('touchstart', dismiss, { once: true, passive: true });
  document.addEventListener('wheel', dismiss, { once: true, passive: true });
})();

(function autoSwipe() {
  if (!carousel || slides.length < 2) return;
  const STEP_MS = 2000;
  const PAUSE_MS = 10000;
  let timer = 0;

  const schedule = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(tick, ms);
  };

  const tick = () => {
    if (document.hidden) {
      schedule(STEP_MS);
      return;
    }
    const w = carousel.clientWidth || 1;
    const idx = Math.max(0, Math.min(slides.length - 1, Math.round(carousel.scrollLeft / w)));
    const next = (idx + 1) % slides.length;
    carousel.scrollTo({ left: next * w, behavior: 'smooth' });
    schedule(STEP_MS);
  };

  const pause = () => schedule(PAUSE_MS);

  document.addEventListener('pointerdown', pause, { passive: true });
  document.addEventListener('touchstart', pause, { passive: true });
  document.addEventListener('wheel', pause, { passive: true });
  document.addEventListener('keydown', pause, { passive: true });

  schedule(STEP_MS);
})();
