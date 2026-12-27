/**
 * Renderers for the v2 design (Nestra-style home preview at /home-v2/).
 * All content comes from the real data files: people are sourced profiles,
 * creators are editorial listings of public creators (not affiliated).
 */
import { people, FIELDS } from '../js/data/people.js';
import { personImage } from '../js/data/people-photos.js';
import { creators } from '../js/data/creators.js';
import { escapeHtml } from '../js/components/render.js';
import { siteConfig } from '../js/config.js';
import { upcomingEvents, EVENTS_REVIEWED } from '../js/data/events.js';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const todayIso = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10); // IST

function eventCard(e, { compact = false } = {}) {
  const [, m, d] = e.start.split('-');
  const ext = '<span class="visually-hidden"> (opens in a new tab)</span>';
  return `<li class="v2-event${compact ? ' v2-event--compact' : ''}" data-event data-start="${e.start}" data-end="${e.end}"${e.tentative ? ' data-tentative' : ''}>
  <div class="v2-event__date" aria-hidden="true">${e.tentative ? '<span class="v2-event__day">TBA</span>' : `<span class="v2-event__day">${Number(d)}</span><span class="v2-event__month">${MONTHS[Number(m) - 1]}</span>`}</div>
  <div class="v2-event__body">
    <div class="v2-event__tags"><span class="v2-event__status" data-event-status>${e.tentative ? 'Dates to be announced' : 'Coming up'}</span><span class="v2-event__cat">${escapeHtml(e.category)}</span></div>
    <h3 class="v2-event__title">${escapeHtml(e.title)}</h3>
    <p class="v2-event__when"><time datetime="${e.start}">${escapeHtml(e.dateLabel)}</time> · ${escapeHtml(e.venue)}, ${escapeHtml(e.area)}</p>
    ${compact ? '' : `<p class="v2-event__text">${escapeHtml(e.text)}</p><p class="v2-event__source">Source: <a href="${escapeHtml(e.source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(e.source.label)}${ext}</a></p>`}
  </div>
</li>`;
}

const arrow = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const born = people.filter((p) => p.connection === 'born');
const bySlug = (slugs) => slugs.map((s) => people.find((p) => p.slug === s)).filter(Boolean);

// A spread of fields for the browse grid and portrait row.
const BROWSE = ['kapil-dev', 'ayushmann-khurrana', 'harnaaz-sandhu', 'neerja-bhanot', 'sabeer-bhatia', 'yuvraj-singh', 'gul-panag', 'jeev-milkha-singh', 'b-praak'];
export const PORTRAITS = ['mona-singh', 'sachin-bansal', 'kapil-dev', 'harnaaz-sandhu', 'jeev-milkha-singh'];

const years = (p) => (p.died ? `${p.born.slice(0, 4)}–${p.died.slice(0, 4)}` : `Born ${p.bornLabel ?? p.born.slice(0, 4)}`);

function personCard(p, root) {
  const field = FIELDS[p.field].label;
  return `<article class="v2-card" data-v2-item data-kind="people" data-field="${escapeHtml(p.field)}">
  <a class="v2-card__link" href="${root}people/${p.slug}/">
    <div class="v2-card__media"><img src="${root}${personImage(p).src}" alt="${escapeHtml(personImage(p).alt)}" width="${personImage(p).width}" height="${personImage(p).height}" loading="lazy" decoding="async"><span class="v2-badge"><i></i>${escapeHtml(field)}</span></div>
    <div class="v2-card__row"><h3 class="v2-card__title">${escapeHtml(p.name)}</h3><span class="v2-card__value">${escapeHtml(years(p))}</span></div>
    <div class="v2-card__row v2-card__row--meta"><span>${escapeHtml(p.role)}</span></div>
  </a>
</article>`;
}

function creatorCard(c, i, root) {
  const img = `${root}${c.profileImage}`;
  return `<article class="v2-card" data-v2-item data-kind="creators" hidden>
  <a class="v2-card__link" href="${root}creators/?profile=${encodeURIComponent(c.id)}">
    <div class="v2-card__media"><img src="${img}" alt="Monogram card for ${escapeHtml(c.name)}" width="480" height="600" loading="lazy" decoding="async"><span class="v2-badge"><i></i>${escapeHtml(c.niche)}</span></div>
    <div class="v2-card__row"><h3 class="v2-card__title">${escapeHtml(c.name)}</h3><span class="v2-card__value">${escapeHtml(c.platform)}</span></div>
    <div class="v2-card__row v2-card__row--meta"><span>@${escapeHtml(c.username)}</span><span>${escapeHtml(c.location)}</span></div>
  </a>
</article>`;
}

export function v2Renderers(root) {
  const browse = bySlug(BROWSE);
  const fields = [...new Set(browse.map((p) => p.field))];
  return {
    'v2-people-count': () => String(people.length),
    'v2-born-count': () => String(born.length),
    'v2-browse-cards': () =>
      browse.map((p) => personCard(p, root)).join('') + creators.slice(0, 6).map((c, i) => creatorCard(c, i, root)).join(''),
    'v2-field-chips': () =>
      ['', ...fields]
        .map(
          (f, i) =>
            `<button type="button" class="v2-chip" data-v2-chip="${f}" aria-pressed="${i === 0}">${f ? escapeHtml(FIELDS[f].label) : 'All'}</button>`,
        )
        .join(''),
    'v2-field-options': () =>
      Object.entries(FIELDS)
        .filter(([k]) => people.some((p) => p.field === k))
        .map(([k, v]) => `<option value="${k}">${escapeHtml(v.label)}</option>`)
        .join(''),
    'v2-portraits': () =>
      bySlug(PORTRAITS)
        .map(
          (p, i) => `<a class="v2-portrait v2-portrait--${i}" href="${root}people/${p.slug}/" data-v2-portrait>
  <div class="v2-portrait__media"><img src="${root}${personImage(p).src}" alt="${escapeHtml(personImage(p).alt)}" width="${personImage(p).width}" height="${personImage(p).height}" loading="lazy" decoding="async"></div>
  <p class="v2-portrait__name">${escapeHtml(p.name)}</p><p class="v2-portrait__role">${escapeHtml(FIELDS[p.field].label)}</p>
</a>`,
        )
        .join(''),
    'v2-social': () =>
      [
        ['Instagram', siteConfig.social.instagram],
        ['YouTube', siteConfig.social.youtube],
        ['X', siteConfig.social.x],
        ['Facebook', siteConfig.social.facebook],
        ['Quora', siteConfig.social.quora],
      ]
        .filter(([, h]) => h)
        .map(([l, h]) => `<li><a href="${escapeHtml(h)}" target="_blank" rel="noopener noreferrer">${l}</a></li>`)
        .join(''),
    'v2-arrow': () => arrow,
    'events-upcoming': () => upcomingEvents(todayIso()).map((e) => eventCard(e)).join(''),
    'events-teaser': () => upcomingEvents(todayIso()).slice(0, 4).map((e) => eventCard(e, { compact: true })).join(''),
    'events-reviewed': () => { const [y, m, d] = EVENTS_REVIEWED.split('-'); return `${Number(d)} ${['January','February','March','April','May','June','July','August','September','October','November','December'][Number(m) - 1]} ${y}`; },
  };
}
