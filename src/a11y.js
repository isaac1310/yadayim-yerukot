// Accessibility menu: display options saved in localStorage and applied as classes on <html>.
// The <head> applies saved options before first paint; this file wires up the panel.
(() => {
  const KEY = 'gh-a11y';
  const root = document.documentElement;
  const btn = document.querySelector('.a11y-btn');
  const panel = document.getElementById('a11y-panel');
  if (!btn || !panel) return;

  const TOGGLES = ['contrast', 'gray', 'links', 'font', 'motion', 'cursor'];
  let state = {};
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { state = {}; }

  function apply() {
    TOGGLES.forEach((k) => root.classList.toggle(`a11y-${k}`, !!state[k]));
    [1, 2, 3].forEach((n) => root.classList.toggle(`a11y-text-${n}`, state.text === n));
    panel.querySelectorAll('[data-a11y]').forEach((b) => b.setAttribute('aria-pressed', String(!!state[b.dataset.a11y])));
    const level = state.text || 0;
    panel.querySelector('.a11y-level').textContent = `${100 + level * 15}%`;
    // aria-disabled, not disabled: a disabled button drops keyboard focus to <body> at the limit
    panel.querySelector('[data-text="-1"]').setAttribute('aria-disabled', String(level === 0));
    panel.querySelector('[data-text="1"]').setAttribute('aria-disabled', String(level === 3));
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: settings last for this page only */ }
  }

  function open() {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    panel.querySelector('.a11y-close').focus();
  }
  function close(returnFocus = true) {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (returnFocus) btn.focus();
  }

  btn.addEventListener('click', () => (panel.hidden ? open() : close()));
  panel.querySelector('.a11y-close').addEventListener('click', () => close());
  panel.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t || t.getAttribute('aria-disabled') === 'true') return;
    if (t.dataset.a11y) state[t.dataset.a11y] = !state[t.dataset.a11y];
    else if (t.dataset.text) state.text = Math.min(3, Math.max(0, (state.text || 0) + Number(t.dataset.text)));
    else if (t.classList.contains('a11y-reset')) state = {};
    else return;
    apply();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) close();
    if (e.key === 'Tab' && !panel.hidden) {
      const items = [...panel.querySelectorAll('button, a[href]')];
      const first = items[0], last = items.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener('click', (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) close(false);
  });

  apply();
})();
