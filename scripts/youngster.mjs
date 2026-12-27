/** Renderers and structured data for /youngster-of-chandigarh/ (data: js/data/youngster.js). */
import { youngster as y } from '../js/data/youngster.js';
import { escapeHtml, formatDate } from '../js/components/render.js';

const num = (n) => n.toLocaleString('en-IN');
const short = (n) => `${Math.floor(n / 1000)}K`;
const reelUrl = (id) => `${y.url}reel/${id}/`;
const newTab = '<span class="visually-hidden"> (opens in a new tab)</span>';
const ext = 'target="_blank" rel="noopener noreferrer"';
const pinnedLikes = y.pinned.reduce((sum, r) => sum + r.likes, 0);
const dayMonth = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/** One dot per 1,000 followers, filling an arch from the top. The last dot is the visitor's. */
function dots() {
  const total = Math.floor(y.followers / 1000);
  const cols = 17;
  const r = cols / 2;
  const out = [];
  let row = 0;
  for (; out.length < total; row++) {
    for (let c = 0; c < cols && out.length < total; c++) {
      const dx = c + 0.5 - r;
      const dy = r - row - 0.5;
      if (dy > 0 && Math.hypot(dx, dy) > r) continue;
      out.push([c, row]);
    }
  }
  const circles = out
    .map(([c, rw], i) => `<circle cx="${c * 10 + 5}" cy="${rw * 10 + 5}" r="3.4" style="--d:${rw + Math.abs(c - 8)}"${i === total - 1 ? ' class="is-you"' : ''}/>`)
    .join('');
  return `<svg viewBox="0 0 ${cols * 10} ${row * 10}" role="img" aria-label="${total} dots arranged in an arch, one for every 1,000 followers">${circles}</svg>`;
}

const media = (root, file) => `${root}assets/images/youngster/${file}.webp`;
const cover = (root, id, w) => `<img src="${media(root, `reel-${id}`)}" alt="" width="${w}" height="${Math.round((w * 16) / 9)}" loading="lazy" decoding="async">`;

export const youngsterRenderers = (root) => ({
  'yoc-url': () => y.url,
  'yoc-handle': () => `@${y.handle}`,
  'yoc-dots': dots,
  'yoc-dot-count': () => String(Math.floor(y.followers / 1000)),
  'yoc-followers': () => short(y.followers),
  'yoc-checked': () => `<time datetime="${y.checked}">${formatDate(y.checked)}</time>`,
  'yoc-stats': () =>
    [
      [short(y.followers), 'followers'],
      [num(y.posts), 'posts'],
      [short(pinnedLikes), `likes on the ${y.pinned.length} pinned reels`],
      ['3', 'cities: Chandigarh, Mohali, Panchkula'],
    ]
      .map(([v, l]) => `<div class="yoc-stat" data-reveal-item><dt>${l}</dt><dd>${v}</dd></div>`)
      .join(''),
  'yoc-stadiums': () => String(Math.floor(y.followers / y.compare.stadium.value)),
  'yoc-seats': () => '<i></i>'.repeat(Math.floor(y.followers / y.compare.stadium.value)),
  'yoc-stadium-seats': () => num(y.compare.stadium.value),
  'yoc-stadium-source': () => y.compare.stadium.source,
  'yoc-share': () => String(Math.floor((y.followers / y.compare.population.value) * 100)),
  'yoc-population': () => num(y.compare.population.value),
  'yoc-population-source': () => y.compare.population.source,
  'yoc-pinned-likes': () => short(pinnedLikes),
  'yoc-pinned': () =>
    y.pinned
      .map(
        (r) => `<li class="yoc-reel" data-reveal-item>
  <div class="yoc-reel__frame" data-reel="${r.id}" data-reel-title="${escapeHtml(r.title)}">${cover(root, r.id, 560)}</div>
  <p class="yoc-reel__likes"><strong>${num(r.likes)}</strong> likes</p>
  <h3 class="yoc-reel__title">${escapeHtml(r.title)}</h3>
  <p class="yoc-reel__foot"><time datetime="${r.date}">${formatDate(r.date)}</time><a class="link-underline" href="${reelUrl(r.id)}" ${ext}>Open on Instagram<span class="visually-hidden">: ${escapeHtml(r.title)} (opens in a new tab)</span></a></p>
</li>`,
      )
      .join(''),
  'yoc-places': () =>
    y.places.map((p) => `<li class="yoc-place"><img src="${media(root, p.image)}" alt="${escapeHtml(p.alt)}" width="560" height="700" loading="lazy" decoding="async"><span class="yoc-place__name">${escapeHtml(p.name)}</span><span class="yoc-place__where">${escapeHtml(p.where)}</span></li>`).join(''),
  'yoc-places-reel': () => reelUrl('DKHOS5Py5aj'),
  'yoc-latest-count': () => String(y.latest.length),
  'yoc-latest-days': () => String((Date.parse(y.latest[0].date) - Date.parse(y.latest.at(-1).date)) / 86400000 + 1),
  'yoc-latest-range': () => `${dayMonth(y.latest.at(-1).date)} to ${formatDate(y.latest[0].date)}`,
  'yoc-latest': () =>
    y.latest
      .map(
        (r) => `<li><a class="yoc-post" href="${reelUrl(r.id)}" ${ext}><span class="yoc-post__cover">${cover(root, r.id, 400)}</span><span class="yoc-post__title">${escapeHtml(r.title)}${newTab}</span><span class="yoc-post__meta"><time datetime="${r.date}">${dayMonth(r.date)}</time>, ${escapeHtml(r.where)}</span></a></li>`,
      )
      .join(''),
});

export const youngsterJsonLd = (siteUrl, canonical) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: canonical,
  dateModified: y.checked,
  isPartOf: { '@type': 'WebSite', url: siteUrl },
  mainEntity: {
    '@type': 'Organization',
    name: y.name,
    logo: `${siteUrl}/assets/images/youngster/logo.webp`,
    alternateName: `@${y.handle}`,
    url: y.url,
    sameAs: [y.url],
    areaServed: ['Chandigarh', 'Mohali', 'Panchkula'].map((name) => ({ '@type': 'City', name })),
    interactionStatistic: { '@type': 'InteractionCounter', interactionType: 'https://schema.org/FollowAction', userInteractionCount: y.followers },
  },
});
