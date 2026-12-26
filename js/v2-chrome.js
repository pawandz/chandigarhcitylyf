/** Site chrome for every page: pill header (glass on scroll, hides on scroll down) and mobile menu. */
const $ = (s, el = document) => el.querySelector(s);

// ─── Header: glass on scroll, hide on scroll down ─────────
export function initChrome() {
  const h = $('[data-v2-header]');
  if (!h) return;
  let last = 0;
  const onScroll = () => {
    const y = window.scrollY;
    h.classList.toggle('is-scrolled', y > 40);
    h.classList.toggle('is-hidden', y > 600 && y > last + 4 && !document.body.classList.contains('menu-open'));
    if (y < last - 4) h.classList.remove('is-hidden');
    last = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const btn = $('[data-v2-menu-toggle]');
  const menu = $('[data-v2-menu]');
  if (!btn || !menu) return;
  const set = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => set(menu.hidden));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
  // The menu button is hidden above 1120px; don't leave the page locked after a rotate or resize.
  matchMedia('(min-width: 1121px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) set(false); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
}
