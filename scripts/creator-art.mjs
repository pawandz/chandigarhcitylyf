/**
 * Typographic monogram cards for creator listings (assets/images/creators/).
 * Creators' own photos belong to them, so listings use generated art until a
 * creator supplies an image they're happy for us to use.
 */
import { mkdirSync, writeFileSync } from 'node:fs';

const COLOURS = {
  'Food & Cafés': ['#6b5a43', '#e9dcc6'],
  'Fashion & Beauty': ['#7a4a52', '#f1d9d6'],
  'Property & Real Estate': ['#3a4a44', '#d9e3dc'],
  'Dance & Music': ['#4a3f63', '#e1dcef'],
  Lifestyle: ['#5a5446', '#ece6d6'],
};
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const initials = (name) =>
  name.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter((w) => /^[A-Z]/.test(w) && w !== 'The').slice(0, 2).map((w) => w[0]).join('');

export function writeCreatorArt(creators) {
  mkdirSync('assets/images/creators', { recursive: true });
  for (const c of creators) {
    const [bg, fg] = COLOURS[c.niche] ?? ['#1c1a17', '#e9dcc6'];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 600" width="480" height="600" role="img" aria-label="Monogram for ${esc(c.name)}">
  <rect width="480" height="600" fill="${bg}"/>
  <circle cx="400" cy="90" r="150" fill="${fg}" opacity=".08"/>
  <circle cx="60" cy="560" r="190" fill="${fg}" opacity=".06"/>
  <text x="34" y="370" font-family="Geist, ui-sans-serif, system-ui, sans-serif" font-size="230" font-weight="500" letter-spacing="-14" fill="${fg}">${esc(initials(c.name))}</text>
  <text x="40" y="500" font-family="Geist, ui-sans-serif, system-ui, sans-serif" font-size="30" font-weight="500" letter-spacing="-1" fill="#fff">${esc(c.name.replace(/\s*\(.*\)/, ''))}</text>
  <text x="40" y="540" font-family="Geist Mono, ui-monospace, monospace" font-size="17" fill="${fg}" opacity=".85">@${esc(c.username)} · ${esc(c.platform)}</text>
</svg>
`;
    writeFileSync(`assets/images/creators/${c.id}.svg`, svg);
  }
}
