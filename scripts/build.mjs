/**
 * Static HTML build for Chandigarhcitylyf.
 *
 *   src/partials/*.html   shared head, header, footer, scripts
 *   src/pages/*.html      one file per page, with a <!--meta {...}--> header
 *   src/templates/article.html  rendered once per entry in js/data/articles.js
 *
 * Output is plain HTML committed to the repo root (GitHub Pages serves it as is).
 * All internal URLs are relative ({{root}}), so the same build works on a custom
 * domain and on https://<user>.github.io/<repo>/. Only 404.html uses basePath.
 *
 * Tokens:
 *   {{root}}  {{> partial}}  {{title}} {{description}} {{canonical}} ...
 *   {{current:<page>}}   aria-current on the active nav link
 *   {{render:<name>}}    output of a renderer below
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { siteConfig } from '../js/config.js';
import { creators, featuredCreators, NICHES, PLATFORMS, LOCATIONS, CONTENT_TYPES } from '../js/data/creators.js';
import { articles, sortedArticles, CATEGORIES } from '../js/data/articles.js';
import { renderCreatorCard, renderArticleCard, escapeHtml, formatDate, arrowIcon } from '../js/components/render.js';
import { PEOPLE_REVIEWED } from '../js/data/people.js';
import { people, peopleRenderers, personContext, peopleListJsonLd } from './people-pages.mjs';
import { writePeopleArt } from './people-art.mjs';
import { v2Renderers, todayIso, PORTRAITS } from './v2-renderers.mjs';
import { pageMarkdown } from './markdown.mjs';
import { upcomingEvents } from '../js/data/events.js';
import { FIELDS } from '../js/data/people.js';
import { writeCreatorArt } from './creator-art.mjs';
import { galleries, GALLERIES_UPDATED } from '../js/data/galleries.js';
import { mcpData, serverCard } from './mcp.mjs';
import { youngsterRenderers, youngsterJsonLd } from './youngster.mjs';

writePeopleArt(people);
writeCreatorArt(creators);

const SRC = 'src';
const read = (p) => readFileSync(p, 'utf8');
// The host caches CSS for a week; a content hash in the URL makes browsers fetch changed files at once.
const cssVersion = (name) => createHash('md5').update(read(`css/${name}.css`).replace(/\r\n/g, '\n')).digest('hex').slice(0, 8);
const partials = Object.fromEntries(
  readdirSync(join(SRC, 'partials')).map((f) => [f.replace(/\.html$/, ''), read(join(SRC, 'partials', f))]),
);

const rootFor = (route) => {
  if (route === '404') return siteConfig.basePath;
  const depth = route.split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
};
const outFileFor = (route) => (route === '404' ? '404.html' : join(route.replace(/^\//, ''), 'index.html'));
const canonicalFor = (route) => `${siteConfig.siteUrl}${route === '404' ? '/404.html' : route}`;

const sentence = (n) => (n === 1 ? '' : 's');
const options = (list) => list.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');

function socialLinks(cls = 'footer__social') {
  const items = [
    ['Instagram', siteConfig.social.instagram],
    ['YouTube', siteConfig.social.youtube],
    ['X', siteConfig.social.x],
    ['Facebook', siteConfig.social.facebook],
    ['Quora', siteConfig.social.quora],
  ];
  return `<ul class="${cls}">${items
    .map(([label, href]) =>
      href
        ? `<li><a class="link-underline" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${label}</a></li>`
        : `<li><span class="is-muted">${label} — launching soon</span></li>`,
    )
    .join('')}</ul>`;
}

const { emails = [], phones = [], address = null } = siteConfig.contact ?? {};
const mapsHref = address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.lines.join(', '))}` : '';
const addressHtml = (sep) => (address ? address.lines.map(escapeHtml).join(sep) : '');
const telHref = (n) => `tel:+91${n.replace(/\D/g, '').slice(-10)}`;
const phoneLabel = (n) => {
  const d = n.replace(/\D/g, '').slice(-10);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
};
const contactList = (items, href, label, empty) =>
  items.length
    ? `<ul class="contact-list">${items.map((v) => `<li><a class="link-underline" href="${href(v)}">${escapeHtml(label(v))}</a></li>`).join('')}</ul>`
    : `<p class="is-muted">${empty}</p>`;

function priceLabel(key) {
  const from = siteConfig.packages[key]?.from;
  return typeof from === 'number' ? `From ₹${from.toLocaleString('en-IN')}` : 'Custom quote';
}

/** Album card for the gallery index and "More albums". */
const albumCard = (g, root) => {
  const cover = g.photos[0];
  return `<article class="story-card" data-reveal-item><a class="story-card__link" href="${root}gallery/${g.slug}/">
  <div class="story-card__media"><img src="${root}assets/images/gallery/${cover.file}-640.webp" alt="${escapeHtml(cover.caption)}" width="640" height="${Math.round((640 * cover.height) / cover.width)}" loading="lazy" decoding="async"${cover.position ? ` style="object-position: ${cover.position}"` : ''}></div>
  <div class="story-card__body"><h3 class="story-card__title">${escapeHtml(g.short)}</h3><p class="story-card__info"><span>${g.photos.length} photos</span></p></div>
</a></article>`;
};

const renderers = (root) => ({
  'gallery-albums': () => galleries.map((g) => albumCard(g, root)).join(''),
  'creators-featured': () => featuredCreators().map((c) => renderCreatorCard(c, root)).join(''),
  'creators-all': () =>
    [...creators]
      .sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
      .map((c) => renderCreatorCard(c, root))
      .join(''),
  'creators-count': () => `${creators.length} profile${sentence(creators.length)}`,
  'niche-options': () => options(NICHES),
  'platform-options': () => options(PLATFORMS),
  'content-options': () => options(CONTENT_TYPES),
  'location-chips': () =>
    LOCATIONS.map(
      (l) => `<label class="chip-toggle"><input type="checkbox" name="location" value="${l}"><span>${l}</span></label>`,
    ).join(''),
  'articles-latest': () => sortedArticles().slice(0, 3).map((a) => renderArticleCard(a, root)).join(''),
  'articles-all': () => sortedArticles().map((a) => renderArticleCard(a, root)).join(''),
  'article-featured': () => {
    const a = sortedArticles().find((x) => x.featured) ?? sortedArticles()[0];
    return renderArticleCard(a, root, { variant: 'feature', headingLevel: 2 });
  },
  'article-city-feature': () => renderArticleCard(articles.find((a) => a.slug === 'a-different-side-of-the-city-beautiful'), root, { variant: 'feature' }),
  'article-city-supporting': () =>
    articles
      .filter((a) => ['reading-the-sector-grid', 'tricity-explained'].includes(a.slug))
      .map((a) => renderArticleCard(a, root, { variant: 'compact' }))
      .join(''),
  'category-chips': () =>
    ['All', ...CATEGORIES]
      .map(
        (c, i) =>
          `<button type="button" class="chip-filter" data-filter-category="${c === 'All' ? '' : escapeHtml(c)}" aria-pressed="${i === 0}">${escapeHtml(c)}</button>`,
      )
      .join(''),
  'social-links': () => socialLinks(),
  'social-cta': () =>
    siteConfig.social.instagram
      ? `<a class="btn btn--ink" href="${escapeHtml(siteConfig.social.instagram)}" target="_blank" rel="noopener noreferrer">Follow the city${arrowIcon}</a>`
      : `<p class="btn btn--ink is-disabled" aria-disabled="true">Follow the city · Handles launching soon</p>`,
  'contact-emails': () => contactList(emails, (e) => `mailto:${escapeHtml(e)}`, (e) => e, 'Email coming soon.'),
  'contact-emails-inline': () => emails.map((e) => `<a href="mailto:${escapeHtml(e)}">${escapeHtml(e)}</a>`).join(' or '),
  'contact-phones': () => contactList(phones, telHref, phoneLabel, 'Phone coming soon.'),
  'contact-address': () =>
    address
      ? `<address class="contact-address"><a href="${escapeHtml(mapsHref)}" target="_blank" rel="noopener noreferrer">${addressHtml('<br>')}</a></address>`
      : '<p class="is-muted">Address coming soon.</p>',
  'contact-cards': () =>
    [
      ...phones.map((p) => ['Call', escapeHtml(phoneLabel(p)), telHref(p)]),
      ...emails.map((e) => ['Email', escapeHtml(e), `mailto:${escapeHtml(e)}`]),
      ...(address
        ? [['Visit', addressHtml('<br>'), escapeHtml(mapsHref), ' contact-tiles__item--wide', ' target="_blank" rel="noopener noreferrer"']]
        : []),
    ]
      .map(
        ([kind, label, href, mod = '', attrs = '']) =>
          `<li class="contact-tiles__item${mod}"><a class="contact-tile" href="${href}"${attrs}><span class="contact-tile__kind">${kind}</span><span class="contact-tile__value">${label}</span>${arrowIcon}</a></li>`,
      )
      .join(''),
  'price-starter': () => priceLabel('starter'),
  'price-growth': () => priceLabel('growth'),
  'price-signature': () => priceLabel('signature'),
  'preview-banner': () =>
    siteConfig.previewBuild
      ? `<p class="preview-flag" role="note">Preview build · Demo content is labelled and will be replaced before launch.</p>`
      : '',
  year: () => String(new Date().getFullYear()),
  // Google Tag Manager and/or GA4 tags, only when valid IDs are configured.
  analytics: () => {
    const out = [];
    const gtm = siteConfig.gtmContainerId;
    if (gtm) {
      if (!/^GTM-[A-Z0-9]{4,10}$/.test(gtm)) throw new Error(`gtmContainerId "${gtm}" doesn't look like a GTM ID (GTM-XXXXXXX)`);
      out.push(`<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtm}');</script>`);
    }
    const id = siteConfig.gaMeasurementId;
    if (id) {
      if (!/^G-[A-Z0-9]{4,12}$/.test(id)) throw new Error(`gaMeasurementId "${id}" doesn't look like a GA4 ID (G-XXXXXXXXXX)`);
      out.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`);
    }
    return out.join('\n');
  },
  // GTM's no-JavaScript fallback, placed right after <body>.
  'analytics-body': () =>
    siteConfig.gtmContainerId
      ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${siteConfig.gtmContainerId}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`
      : '',
  'privacy-analytics': () =>
    siteConfig.gaMeasurementId || siteConfig.gtmContainerId
      ? 'We use Google Analytics to understand how visitors use the site, such as which pages are viewed and roughly where visitors come from. Google Analytics sets cookies and processes this data on Google’s servers under <a class="link-underline" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>. It does not tell us who you are. You can block it with your browser’s privacy settings or the <a class="link-underline" href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>. Fonts are loaded from Google Fonts.'
      : 'The site itself does not set tracking cookies or use analytics. Fonts are loaded from Google Fonts.',
  ...v2Renderers(root),
  ...peopleRenderers(root),
  ...youngsterRenderers(root),
});

function fill(template, ctx) {
  let html = template;
  // Partials may themselves contain tokens, so expand them first (two levels).
  for (let i = 0; i < 2; i++) html = html.replace(/\{\{>\s*([\w-]+)\s*\}\}/g, (_, name) => partials[name] ?? '');
  const r = renderers(ctx.root);
  html = html.replace(/\{\{current:([\w-]+)\}\}/g, (_, page) => (page === ctx.page ? 'aria-current="page"' : ''));
  html = html.replace(/\{\{render:([\w-]+)\}\}/g, (_, name) => {
    if (!r[name]) throw new Error(`Unknown renderer: ${name}`);
    return r[name]();
  });
  html = html.replace(/\{\{(\w+)\}\}/g, (m, key) => (key in ctx ? ctx[key] : m));
  const leftover = html.match(/\{\{[^}]*\}\}/);
  if (leftover) throw new Error(`Unresolved token ${leftover[0]} in ${ctx.route}`);
  return html;
}

function write(file, html) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/\n{3,}/g, '\n\n'));
  console.log(`  ✓ ${file}`);
}

const mdPages = [];
/** Write a page and its Markdown twin (index.md beside index.html). */
function writePage(route, html, { title, description, updated, section }) {
  write(outFileFor(route), html);
  if (route === '404') return;
  const url = canonicalFor(route);
  const plainTitle = title.replace(/\s*\|\s*Chandigarhcitylyf$/, '');
  write(join(route.replace(/^\//, ''), 'index.md'), pageMarkdown({ title: plainTitle, description, url, html, updated }));
  mdPages.push({ route, url, title: plainTitle, description, section });
}

const SERVICES = [
  ['Influencer marketing', 'Matching businesses with Tricity creators whose audience and style fit the brand, then managing the collaboration end to end.'],
  ['Reels & video production', 'Short-form video produced with local creators and videographers, ready for the business’s own channels.'],
  ['Food & lifestyle promotions', 'Tasting sessions, menu launches and lifestyle features for cafés, restaurants, studios and stores.'],
  ['Local business features', 'A Chandigarhcitylyf story about a business, clearly labelled when sponsored.'],
  ['Launch & event coverage', 'Creator invitations, on-the-day content and recap reels for openings and events.'],
  ['Monthly creator campaigns', 'An ongoing calendar of creator content for businesses that want a steady local presence.'],
];

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/assets/brand/logo-light.png`,
  slogan: siteConfig.tagline,
  areaServed: ['Chandigarh', 'Mohali', 'Panchkula'].map((name) => ({ '@type': 'City', name })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Creator marketing services',
    url: `${siteConfig.siteUrl}/for-businesses/`,
    itemListElement: SERVICES.map(([name, description]) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, description, areaServed: 'Chandigarh Tricity', provider: { '@type': 'Organization', name: siteConfig.name } },
    })),
  },
  ...(Object.values(siteConfig.social).some(Boolean) ? { sameAs: Object.values(siteConfig.social).filter(Boolean) } : {}),
  ...(emails[0] ? { email: emails[0] } : {}),
  ...(phones[0] ? { telephone: phoneLabel(phones[0]) } : {}),
  ...(address
    ? {
        address: {
          '@type': 'PostalAddress',
          streetAddress: address.streetAddress,
          addressLocality: address.addressLocality,
          addressRegion: address.addressRegion,
          postalCode: address.postalCode,
          addressCountry: address.addressCountry,
        },
      }
    : {}),
  ...(emails.length || phones.length
    ? {
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          areaServed: 'IN',
          ...(emails.length ? { email: emails[0] } : {}),
          ...(phones.length ? { telephone: phoneLabel(phones[0]) } : {}),
        },
      }
    : {}),
};

const jsonLdTag = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

function baseCtx(meta) {
  const root = rootFor(meta.route);
  return {
    ...meta,
    root,
    canonical: canonicalFor(meta.route),
    ogType: meta.ogType ?? 'website',
    robots: meta.robots ?? (meta.route === '404' ? 'noindex' : 'index, follow'),
    stylesheets: (meta.layout === 'v2' ? ['v2'] : ['main', 'v2']).map((n) => `<link rel="stylesheet" href="${root}css/${n}.css?v=${cssVersion(n)}">`).join('\n'),
    fontsHref: 'https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap',
    headerMod: meta.layout === 'v2' ? '' : ' v2-header--solid',
    jsonld: meta.jsonld ?? '',
    siteName: siteConfig.name,
    ogImage: `${siteConfig.siteUrl}/assets/brand/og-image-v2.png`,
    extraHead: meta.extraHead ?? '',
    mdAlternate: meta.route === '404' ? '' : `<link rel="alternate" type="text/markdown" href="${canonicalFor(meta.route)}index.md">`,
    arrow: arrowIcon,
  };
}

function homeJsonLd(meta) {
  const site = siteConfig.siteUrl;
  const portraits = PORTRAITS.map((s) => people.find((p) => p.slug === s)).filter(Boolean);
  const events = upcomingEvents(todayIso()).slice(0, 4);
  return [
    orgJsonLd,
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: siteConfig.name,
      url: site,
      potentialAction: { '@type': 'SearchAction', target: `${site}/creators/?q={search_term_string}`, 'query-input': 'required name=search_term_string' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url: `${site}/`,
      isPartOf: { '@type': 'WebSite', url: site },
      about: { '@type': 'City', name: 'Chandigarh', sameAs: 'https://www.wikidata.org/wiki/Q43433' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Made in Chandigarh',
      itemListElement: portraits.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Person', name: p.name, jobTitle: p.role, description: p.summary, url: `${site}/people/${p.slug}/`, ...(p.wiki ? { sameAs: p.wiki } : {}) },
      })),
    },
    ...events.map((e) => ({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: e.title,
      description: e.text,
      startDate: e.start,
      endDate: e.end,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      ...(e.tentative ? {} : { eventStatus: 'https://schema.org/EventScheduled' }),
      location: { '@type': 'Place', name: e.venue, address: { '@type': 'PostalAddress', streetAddress: e.area, addressLocality: 'Chandigarh', addressCountry: 'IN' } },
      url: `${site}/events-in-chandigarh/`,
    })),
  ]
    .map(jsonLdTag)
    .join('');
}

console.log('Building pages…');
const sitemap = [];
// lastmod for a hand-written page: the date its source last changed in git,
// or today when it has uncommitted edits (or git is unavailable).
const gitDate = (path) => {
  try {
    if (execFileSync('git', ['status', '--porcelain', '--', path], { encoding: 'utf8' }).trim()) return todayIso();
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', path], { encoding: 'utf8' }).trim() || todayIso();
  } catch { return todayIso(); }
};
// Keep titles inside what Google shows: add the brand only when it fits.
const withBrand = (t, max = 65) => (`${t} | ${siteConfig.name}`.length <= max ? `${t} | ${siteConfig.name}` : t);

for (const file of readdirSync(join(SRC, 'pages'))) {
  const raw = read(join(SRC, 'pages', file));
  const match = raw.match(/^<!--meta\s*([\s\S]*?)-->\s*/);
  if (!match) throw new Error(`${file} is missing its <!--meta {...}--> header`);
  const meta = JSON.parse(match[1]);
  const body = raw.slice(match[0].length);
  const ctx = baseCtx(meta);
  if (meta.route === '/') ctx.jsonld = homeJsonLd(meta);
  if (meta.route === '/people/') ctx.jsonld += peopleListJsonLd(siteConfig.siteUrl);
  if (meta.page === 'youngster') ctx.jsonld += jsonLdTag(youngsterJsonLd(siteConfig.siteUrl, canonicalFor(meta.route)));
  if (meta.breadcrumb) {
    ctx.jsonld += jsonLdTag({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: canonicalFor(meta.route) },
      ],
    });
  }
  const v2 = meta.layout === 'v2';
  const html = fill(
    `${partials.head}${partials['v2-header']}<main id="main" tabindex="-1">${body}</main>${partials['v2-footer']}${v2 ? partials['v2-scripts'] : partials.scripts}`,
    ctx,
  );
  writePage(meta.route, html, { title: meta.title, description: meta.description, section: 'Pages' });
  if (meta.route !== '404' && meta.sitemap !== false) sitemap.push({ loc: canonicalFor(meta.route), lastmod: gitDate(join(SRC, 'pages', file)), priority: meta.route === '/' ? '1.0' : '0.8' });
}

console.log('Building articles…');
const articleTpl = read(join(SRC, 'templates', 'article.html'));
const bodyBlock = (b, root) => {
  switch (b.type) {
    case 'h2': return `<h2>${escapeHtml(b.text)}</h2>`;
    case 'p': return `<p>${escapeHtml(b.text)}</p>`;
    case 'quote': return `<blockquote class="article__quote"><p>${escapeHtml(b.text)}</p></blockquote>`;
    case 'note': return `<aside class="article__note"><p>${escapeHtml(b.text)}</p></aside>`;
    case 'list': return `<ul>${b.items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>`;
    case 'links': return `<nav class="article__links" aria-label="${escapeHtml(b.title)}"><h2>${escapeHtml(b.title)}</h2><ul>${b.items.map((i) => `<li><a href="${root}${escapeHtml(i.href)}">${escapeHtml(i.text)}</a></li>`).join('')}</ul></nav>`;
    default: throw new Error(`Unknown block type ${b.type}`);
  }
};

for (const a of articles) {
  const route = `/stories/${a.slug}/`;
  const ctx = baseCtx({
    route,
    page: 'stories',
    title: withBrand(a.title),
    description: a.excerpt,
    ogType: 'article',
    bodyClass: 'page-article',
    extraHead: `<meta property="article:published_time" content="${a.published}"><meta property="article:modified_time" content="${a.updated}"><meta property="article:section" content="${escapeHtml(a.category)}">`,
  });
  ctx.jsonld =
    jsonLdTag({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: a.title,
      description: a.excerpt,
      datePublished: a.published,
      dateModified: a.updated,
      articleSection: a.category,
      author: { '@type': 'Organization', name: a.author },
      image: `${siteConfig.siteUrl}/${a.image}`,
      publisher: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.siteUrl, logo: { '@type': 'ImageObject', url: `${siteConfig.siteUrl}/assets/brand/logo-light.png` } },
      mainEntityOfPage: canonicalFor(route),
    }) +
    jsonLdTag({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Stories', item: `${siteConfig.siteUrl}/stories/` },
        { '@type': 'ListItem', position: 3, name: a.title, item: canonicalFor(route) },
      ],
    });
  const related = articles.filter((x) => x.slug !== a.slug).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 3);
  const share = encodeURIComponent(canonicalFor(route));
  Object.assign(ctx, {
    articleTitle: escapeHtml(a.title),
    articleCategory: escapeHtml(a.category),
    articleIntro: escapeHtml(a.intro),
    articleAuthor: escapeHtml(a.author),
    articlePublishedIso: a.published,
    articlePublished: formatDate(a.published),
    articleUpdatedIso: a.updated,
    articleUpdated: formatDate(a.updated),
    articleReading: String(a.readingTime),
    articleImage: escapeHtml(a.image),
    articleImageAlt: escapeHtml(a.imageAlt),
    articleCaption: escapeHtml(a.caption ?? ''),
    articleBody: a.body.map((x) => bodyBlock(x, ctx.root)).join('\n'),
    sponsoredNotice: a.sponsored
      ? '<p class="notice notice--sponsored"><strong>Sponsored.</strong> This story was paid for by a partner. Chandigarhcitylyf retains editorial control.</p>'
      : '',
    relatedCards: related.map((r) => renderArticleCard(r, ctx.root)).join(''),
    shareWhatsapp: `https://wa.me/?text=${encodeURIComponent(a.title + ' ')}${share}`,
    shareX: `https://twitter.com/intent/tweet?text=${encodeURIComponent(a.title)}&url=${share}`,
    shareLinkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${share}`,
    canonicalUrl: canonicalFor(route),
  });
  const html = fill(`${partials.head}${partials['v2-header']}<main id="main" tabindex="-1">${articleTpl}</main>${partials['v2-footer']}${partials.scripts}`, ctx);
  writePage(route, html, { title: ctx.title, description: a.excerpt, updated: a.updated, section: 'Stories' });
  sitemap.push({ loc: canonicalFor(route), lastmod: a.updated, priority: '0.6' });
}

console.log('Building gallery…');
const galleryTpl = read(join(SRC, 'templates', 'gallery.html'));
const newTab = '<span class="visually-hidden"> (opens in a new tab)</span>';
const extLink = (href, text) => `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(text)}${newTab}</a>`;
for (const g of galleries) {
  const route = `/gallery/${g.slug}/`;
  const ctx = baseCtx({ route, page: 'gallery', title: withBrand(g.title), description: g.description, bodyClass: 'page-album' });
  const src = (p) => `${siteConfig.siteUrl}/assets/images/gallery/${p.file}.webp`;
  ctx.jsonld =
    jsonLdTag({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: g.title,
      description: g.description,
      url: canonicalFor(route),
      dateModified: GALLERIES_UPDATED,
      image: g.photos.map((p) => ({
        '@type': 'ImageObject',
        contentUrl: src(p),
        caption: p.caption,
        creator: { '@type': 'Person', name: p.author },
        creditText: p.author,
        ...(p.licenceUrl ? { license: p.licenceUrl, acquireLicensePage: p.source } : {}),
      })),
    }) +
    jsonLdTag({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Photo Gallery', item: `${siteConfig.siteUrl}/gallery/` },
        { '@type': 'ListItem', position: 3, name: g.short, item: canonicalFor(route) },
      ],
    });
  Object.assign(ctx, {
    albumTitle: escapeHtml(g.title),
    albumShort: escapeHtml(g.short),
    albumIntro: escapeHtml(g.intro),
    albumCount: String(g.photos.length),
    albumPhotos: g.photos
      .map((p, i) => {
        const file = `${ctx.root}assets/images/gallery/${p.file}`;
        const credit = ['Photo: ' + escapeHtml(p.author), p.source && extLink(p.source, 'Wikimedia Commons'), p.licence && (p.licenceUrl ? extLink(p.licenceUrl, p.licence) : escapeHtml(p.licence))].filter(Boolean).join(', ');
        return `<figure class="album__photo"><a href="${file}.webp" aria-label="Open full photo: ${escapeHtml(p.caption)}"><img src="${file}.webp" srcset="${file}-640.webp 640w, ${file}.webp ${p.width}w" sizes="${i ? '(min-width: 800px) 50vw, 100vw' : '100vw'}" alt="${escapeHtml(p.caption)}" width="${p.width}" height="${p.height}" ${i ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}${p.position ? ` style="object-position: ${p.position}"` : ''}></a><figcaption>${escapeHtml(p.caption)}<small>${credit}</small></figcaption></figure>`;
      })
      .join('\n'),
    albumLinks: `<nav class="article__links" aria-label="Read more"><h2>Read more</h2><ul>${g.links.map(([href, text]) => `<li><a href="${ctx.root}${href}">${escapeHtml(text)}</a></li>`).join('')}</ul></nav>`,
    moreAlbums: galleries.filter((x) => x !== g).map((x) => albumCard(x, ctx.root)).join(''),
  });
  const html = fill(`${partials.head}${partials['v2-header']}<main id="main" tabindex="-1">${galleryTpl}</main>${partials['v2-footer']}${partials.scripts}`, ctx);
  writePage(route, html, { title: g.title, description: g.description, updated: GALLERIES_UPDATED, section: 'Photo gallery' });
  sitemap.push({ loc: canonicalFor(route), lastmod: GALLERIES_UPDATED, priority: '0.6', images: g.photos.map(src) });
}

console.log('Building people…');
const personTpl = read(join(SRC, 'templates', 'person.html'));
for (const p of people) {
  const route = `/people/${p.slug}/`;
  const ctx = baseCtx({
    route,
    page: 'people',
    title: withBrand(`${p.name} — Born in Chandigarh: Biography & Facts`),
    description: p.summary,
    ogType: 'profile',
    bodyClass: 'page-person',
  });
  Object.assign(ctx, personContext(p, ctx.root, { canonical: canonicalFor(route), siteUrl: siteConfig.siteUrl, arrowIcon }));
  const html = fill(`${partials.head}${partials['v2-header']}<main id="main" tabindex="-1">${personTpl}</main>${partials['v2-footer']}${partials.scripts}`, ctx);
  writePage(route, html, { title: `${p.name} — ${p.role}`, description: p.summary, updated: PEOPLE_REVIEWED, section: `People: ${FIELDS[p.field]?.label ?? 'Other'}` });
  sitemap.push({ loc: canonicalFor(route), lastmod: PEOPLE_REVIEWED, priority: '0.7' });
}

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemap.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.priority}</priority>${(u.images ?? []).map((i) => `<image:image><image:loc>${i}</image:loc></image:image>`).join('')}</url>`).join('\n')}
</urlset>
`,
);
write(
  'robots.txt',
  `# Content Signals (https://contentsignals.org): how this site's content may be used.
# search: building a search index and linking to results — yes.
# ai-input: using content to answer a question in real time (RAG, grounding) — yes.
# ai-train: training or fine-tuning AI models — no.
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

Sitemap: ${siteConfig.siteUrl}/sitemap.xml
`,
);

const PAGE_ORDER = ['/', '/creators/', '/people/', '/events-in-chandigarh/', '/city-life/', '/stories/', '/gallery/', '/for-businesses/', '/advertise-with-us/', '/contact/', '/about/', '/youngster-of-chandigarh/', '/info/', '/privacy/', '/terms/'];
const mdLink = (p) => `- [${p.title}](${p.url}index.md)${p.description ? `: ${p.description}` : ''}`;
const sections = new Map();
for (const p of mdPages) {
  if (p.section === 'Pages') continue;
  const key = p.section.startsWith('People') ? 'Famous people from Chandigarh' : p.section;
  if (!sections.has(key)) sections.set(key, []);
  sections.get(key).push(p);
}
const mainPages = mdPages.filter((p) => p.section === 'Pages').sort((a, b) => (PAGE_ORDER.indexOf(a.route) + 1 || 99) - (PAGE_ORDER.indexOf(b.route) + 1 || 99));
const contactBits = [
  emails.length ? `email ${emails.join(' or ')}` : '',
  phones.length ? `phone ${phones.map(phoneLabel).join(' or ')}` : '',
  address ? `office ${address.lines.join(', ')}` : '',
].filter(Boolean);
write(
  'llms.txt',
  `# ${siteConfig.name}

> ${siteConfig.name} is a city guide and creator-marketing platform for Chandigarh, India, and the Tricity (Mohali, Panchkula). It lists local content creators, profiles famous people from Chandigarh with sourced facts, tracks events in the city, publishes local stories, and connects businesses with creators for campaigns.

Every page is also available as Markdown: add \`index.md\` to any page URL (for example ${siteConfig.siteUrl}/people/index.md), or request a page with the header \`Accept: text/markdown\`.

Facts about people and events are taken from cited sources (Wikipedia, Wikidata, news reports); each page links its sources. ${contactBits.length ? `Contact: ${contactBits.join('; ')}.` : ''} Businesses and creators can get in touch through the forms at ${siteConfig.siteUrl}/contact/.

## Main pages

${mainPages.map(mdLink).join('\n')}

${[...sections].map(([name, list]) => `## ${name}\n\n${list.map(mdLink).join('\n')}`).join('\n\n')}

## Optional

- [Sitemap](${siteConfig.siteUrl}/sitemap.xml): every page URL
- [MCP server card](${siteConfig.siteUrl}/.well-known/mcp/server-card.json): read-only MCP tools (Streamable HTTP) at ${siteConfig.siteUrl}/mcp
`,
);

write('mcp-data.json', `${JSON.stringify(await mcpData())}\n`);
write('.well-known/mcp/server-card.json', `${JSON.stringify(serverCard, null, 2)}\n`);
console.log('Done.');
