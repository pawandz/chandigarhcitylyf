/**
 * Chandigarhcitylyf v2 — interactions and scroll motion for layout "v2" pages.
 * Uses the vendored GSAP + ScrollTrigger + Lenis. Everything degrades to a
 * static, fully visible page if those are missing or motion is reduced.
 */
import { initForms } from './forms.js';
import { initChrome } from './v2-chrome.js';
import { initEventStatus } from './events-status.js';

clearTimeout(window.__cfReveal);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reduced motion: hold the hero video on its poster frame.
if (reduce) $$('video[data-v2-hero-img]').forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });

const safe = (name, fn) => { try { fn(); } catch (e) { console.error(`[v2] ${name}`, e); } };

// ─── Hero search: Creators / People tabs ─────────
function search() {
  const form = $('[data-v2-search]');
  if (!form) return;
  const root = document.documentElement.dataset.root || './';
  const tabs = $$('[data-v2-search-tab]', form);
  const select = (kind) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.v2SearchTab === kind)));
    $$('[data-v2-search-for]', form).forEach((f) => {
      const on = f.dataset.v2SearchFor === kind;
      f.hidden = !on;
      $$('input, select', f).forEach((el) => (el.disabled = !on));
    });
    form.action = `${root}${kind === 'people' ? 'people/' : 'creators/'}`;
  };
  tabs.forEach((t) => t.addEventListener('click', () => select(t.dataset.v2SearchTab)));
  // Drop empty fields so the URL stays clean.
  form.addEventListener('submit', () => $$('input, select', form).forEach((el) => { if (!el.value) el.disabled = true; }));
  addEventListener('pageshow', () => select($('[aria-selected="true"]', form).dataset.v2SearchTab));
}

// ─── Browse: kind toggle + field chips ────────────
function browse() {
  const grid = $('[data-v2-grid]');
  if (!grid) return;
  const root = document.documentElement.dataset.root || './';
  const items = $$('[data-v2-item]', grid);
  const chips = $('[data-v2-chips]');
  const note = $('[data-v2-creators-note]');
  const all = $('[data-v2-browse-all]');
  let kind = 'people';
  let field = '';
  const apply = () => {
    const shown = items.filter((el) => el.dataset.kind === kind && (kind !== 'people' || !field || el.dataset.field === field));
    items.forEach((el) => (el.hidden = !shown.includes(el)));
    chips.hidden = kind !== 'people';
    note.hidden = kind !== 'creators';
    all.firstChild.textContent = kind === 'people' ? 'View all famous names' : 'Browse all creators';
    all.href = `${root}${kind === 'people' ? `people/${field ? `?field=${field}` : ''}` : 'creators/'}`;
    if (window.gsap && !reduce) gsap.fromTo(shown, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06, overwrite: true });
    window.ScrollTrigger?.refresh();
  };
  $$('[data-v2-kind]').forEach((b) =>
    b.addEventListener('click', () => {
      kind = b.dataset.v2Kind;
      $$('[data-v2-kind]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      apply();
    }),
  );
  $$('[data-v2-chip]').forEach((c) =>
    c.addEventListener('click', () => {
      field = c.dataset.v2Chip;
      $$('[data-v2-chip]').forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      apply();
    }),
  );
}

// ─── City slider ──────────────────────────────────
function slider() {
  const wrap = $('[data-v2-slider]');
  if (!wrap) return;
  const slides = $$('[data-v2-slide]', wrap);
  const dots = $('[data-v2-dots]', wrap);
  let i = 0;
  let timer;
  slides.forEach((s, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Show ${s.querySelector('h3').textContent}`);
    b.addEventListener('click', () => go(n, true));
    dots.append(b);
  });
  const go = (n, user = false) => {
    const prev = slides[i];
    i = (n + slides.length) % slides.length;
    if (prev !== slides[i]) {
      prev.classList.remove('is-active');
      prev.classList.add('is-leaving');
      setTimeout(() => prev.classList.remove('is-leaving'), 1000);
    }
    slides.forEach((s, k) => { s.classList.toggle('is-active', k === i); s.setAttribute('aria-hidden', String(k !== i)); s.inert = k !== i; });
    [...dots.children].forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    if (user) restart();
  };
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(i + 1), 6000); };
  $('[data-v2-prev]', wrap).addEventListener('click', () => go(i - 1, true));
  $('[data-v2-next]', wrap).addEventListener('click', () => go(i + 1, true));
  wrap.addEventListener('pointerenter', () => clearInterval(timer));
  wrap.addEventListener('pointerleave', restart);
  wrap.addEventListener('focusin', () => clearInterval(timer));
  // Swipe
  let x0 = null;
  const area = $('[data-v2-slides]', wrap);
  area.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  area.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(i + (e.clientX < x0 ? 1 : -1), true); x0 = null; });
  go(0);
  restart();
}

// ─── Scroll motion ────────────────────────────────
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const w = document.createElement('span');
          w.className = 'w';
          w.innerHTML = `<span>${part}</span>`;
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return $$('.w > span', el);
}

function motion() {
  const { gsap, ScrollTrigger, Lenis } = window;
  if (!gsap || !ScrollTrigger || reduce) return;
  gsap.registerPlugin(ScrollTrigger);

  if (Lenis) {
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }

  // Hero intro: image settles, wordmark letters rise, UI fades up.
  const word = $('[data-v2-word]');
  if (word) {
    word.innerHTML = [...word.textContent].map((c) => `<span class="ch">${c}</span>`).join('');
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('[data-v2-hero-img]', { scale: 1.25, duration: 2.4 }, 0)
      .from($$('.ch', word), { yPercent: 110, opacity: 0, duration: 1.4, stagger: 0.06 }, 0.2)
      .from('.v2-hero [data-v2-fade]', { y: 24, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.7)
      .from('.v2-header__pill', { y: -20, opacity: 0, duration: 1, stagger: 0.1 }, 0.5);

    // On scroll: hero image zooms, wordmark drifts up and fades, frame rounds in.
    gsap.to('[data-v2-hero-img]', { yPercent: 12, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '[data-v2-hero]', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to(word, { yPercent: -35, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '[data-v2-hero]', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('[data-v2-hero-frame]', { scale: 0.95, borderRadius: 48, ease: 'none', scrollTrigger: { trigger: '[data-v2-hero]', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // Marquee
  const track = $('[data-v2-marquee]');
  if (track) {
    track.innerHTML += track.innerHTML;
    const tween = gsap.to(track, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ onUpdate: (s) => gsap.to(tween, { timeScale: s.direction * (1 + Math.min(Math.abs(s.getVelocity()) / 600, 4)), duration: 0.4, overwrite: true }) });
  }

  // Headings: word-by-word rise.
  $$('[data-v2-split]').forEach((h) => {
    const words = splitWords(h);
    gsap.from(words, { yPercent: 105, duration: 1.1, ease: 'expo.out', stagger: 0.04, scrollTrigger: { trigger: h, start: 'top 85%' } });
  });

  // Simple fades outside the hero.
  $$('[data-v2-fade]').filter((el) => !el.closest('.v2-hero')).forEach((el) => {
    gsap.from(el, { y: 28, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // Card grid: staggered rise with a soft scale.
  ScrollTrigger.batch('[data-v2-item]:not([hidden])', {
    start: 'top 90%',
    onEnter: (els) => gsap.fromTo(els, { y: 60, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'expo.out', stagger: 0.08 }),
  });

  // Image reveal (clip from bottom) + parallax.
  $$('[data-v2-reveal-img]').forEach((el) => {
    gsap.from(el, { clipPath: 'inset(18% 8% 0% 8% round 24px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
  $$('[data-v2-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // Slider frame grows in.
  const slides = $('[data-v2-slides]');
  if (slides) gsap.from(slides, { scale: 0.92, borderRadius: 64, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: slides, start: 'top 85%' } });

  // Count-ups.
  $$('[data-v2-count]').forEach((el) => {
    const end = Number(el.dataset.v2Count);
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => (el.textContent = Math.round(o.v)) });
  });

  // Portraits: rise in a wave, then drift at different speeds.
  const portraits = $$('[data-v2-portrait]');
  if (portraits.length) {
    gsap.from(portraits, { y: 120, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: { each: 0.08, from: 'center' }, scrollTrigger: { trigger: portraits[0].parentElement, start: 'top 85%' } });
    if (matchMedia('(min-width: 901px)').matches) {
      portraits.forEach((p, n) => {
        const d = [40, -10, -50, -10, 40][n] ?? 0;
        gsap.to(p, { y: d, ease: 'none', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }
  }

  // CTA frame scales up as it enters.
  const cta = $('.v2-cta__frame');
  if (cta) gsap.from(cta, { scale: 0.9, borderRadius: 64, ease: 'none', scrollTrigger: { trigger: cta, start: 'top bottom', end: 'top 30%', scrub: true } });

  addEventListener('load', () => ScrollTrigger.refresh());
}

// Wait for the deferred vendor scripts before starting motion.
const start = () => {
  safe('chrome', initChrome);
  safe('events', initEventStatus);
  safe('search', search);
  safe('browse', browse);
  safe('slider', slider);
  safe('forms', initForms);
  safe('motion', motion);
};
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
