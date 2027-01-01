// Small helpers for the case-study pages. No outside scripts.

// 1. "Expand all / Collapse all" button for the main sections.
(() => {
  const btn = document.getElementById('toggle-all');
  if (!btn) return;
  const secs = () => [...document.querySelectorAll('details.sec')];
  const sync = () => { btn.textContent = secs().every(d => d.open) ? 'Collapse all' : 'Expand all'; };
  btn.addEventListener('click', () => {
    const open = !secs().every(d => d.open);
    secs().forEach(d => { d.open = open; });
    sync();
  });
  secs().forEach(d => d.addEventListener('toggle', sync));
  sync();
})();

// 2. Links like href="#timeline" open that section before scrolling to it.
const openTarget = id => {
  const el = id && document.getElementById(id);
  if (!el) return;
  const sec = el.closest('details.sec') || (el.matches('details.sec') ? el : null);
  if (sec) sec.open = true;
  el.scrollIntoView({block: 'start'});
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (!document.getElementById(id)) return;
  e.preventDefault();
  history.replaceState(null, '', '#' + id);
  openTarget(id);
});
if (location.hash) openTarget(location.hash.slice(1));

// 3. Tabs: a .tabs block holds buttons [data-tab="x"] and panels [data-panel="x"].
document.querySelectorAll('.tabs').forEach((box, n) => {
  const buttons = [...box.querySelectorAll(':scope > .tablist [data-tab]')];
  const panels = [...box.querySelectorAll(':scope > [data-panel]')];
  const show = key => {
    buttons.forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === key)));
    panels.forEach(p => { p.hidden = p.dataset.panel !== key; });
  };
  buttons.forEach((b, i) => {
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.id = `tab-${n}-${i}`;
    b.addEventListener('click', () => show(b.dataset.tab));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const next = buttons[(i + d + buttons.length) % buttons.length];
      next.focus(); show(next.dataset.tab);
    });
  });
  box.querySelector('.tablist')?.setAttribute('role', 'tablist');
  panels.forEach(p => p.setAttribute('role', 'tabpanel'));
  if (buttons[0]) show(buttons[0].dataset.tab);
});
