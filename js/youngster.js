/** /youngster-of-chandigarh/: click-to-load reel embeds and the place picker. */
export function initYoungster() {
  const video = document.querySelector('[data-yoc-video]');
  const toggle = document.querySelector('[data-yoc-video-toggle]');
  if (video && toggle) {
    // The label follows the real state, so it's right even when autoplay is blocked.
    const label = () => { toggle.textContent = video.paused ? 'Play video' : 'Pause video'; };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.removeAttribute('autoplay');
      video.pause();
    }
    video.addEventListener('play', label);
    video.addEventListener('pause', label);
    toggle.addEventListener('click', () => (video.paused ? video.play().catch(() => {}) : video.pause()));
    toggle.hidden = false;
    label();
  }

  // Nothing loads from Instagram until the visitor asks for it.
  document.querySelectorAll('[data-reel]').forEach((frame) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn--lime';
    btn.textContent = 'Show reel here';
    btn.setAttribute('aria-label', `Show reel here: ${frame.dataset.reelTitle}`);
    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.instagram.com/reel/${encodeURIComponent(frame.dataset.reel)}/embed/`;
      iframe.title = `Instagram reel: ${frame.dataset.reelTitle}`;
      iframe.allow = 'encrypted-media; fullscreen; picture-in-picture';
      frame.classList.add('is-loaded');
      frame.replaceChildren(iframe);
      iframe.focus();
      window.ScrollTrigger?.refresh();
    });
    frame.append(btn);
  });

  const picker = document.querySelector('[data-place-picker]');
  const places = [...document.querySelectorAll('.yoc-place')];
  if (!picker || !places.length) return;
  const result = picker.querySelector('[role="status"]');
  let last = -1;
  picker.hidden = false;
  picker.querySelector('button').addEventListener('click', () => {
    let i;
    do i = Math.floor(Math.random() * places.length); while (i === last && places.length > 1);
    places[last]?.classList.remove('is-picked');
    places[i].classList.add('is-picked');
    last = i;
    const text = (sel) => places[i].querySelector(sel).textContent;
    result.textContent = `Go to ${text('.yoc-place__name')}, ${text('.yoc-place__where')}.`;
  });
}
