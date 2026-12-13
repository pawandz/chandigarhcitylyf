/**
 * WebMCP tools for in-browser AI agents (navigator.modelContext).
 *
 * Read-only lookups over the site's own data: famous people, creators,
 * events, stories and contact details. Nothing here sends a form or changes
 * anything, so an agent can't create spam leads through these tools; to get
 * in touch, agents are pointed at the contact page, where a person submits.
 *
 * Data modules are imported only when a tool runs, so ordinary visitors
 * download nothing extra. Browsers without WebMCP skip this file entirely.
 */
const mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined;

if (mc && (typeof mc.registerTool === 'function' || typeof mc.provideContext === 'function')) {
  const siteRoot = new URL('../', import.meta.url);
  const abs = (path) => new URL(path, siteRoot).href;
  const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  const clampLimit = (n, def = 10) => Math.min(Math.max(Number.isInteger(n) ? n : def, 1), 50);
  const result = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data, null, 2) }] });
  const istToday = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);

  const tools = [
    {
      name: 'search_famous_people',
      description:
        'Search famous people from Chandigarh, India (sportspeople, actors, founders, musicians and more). Matches name, role and summary. Returns each person’s field, role, birth date, short summary and profile URL. Facts are sourced from Wikipedia/Wikidata.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Words to match, e.g. "cricket captain" or "Ayushmann". Leave empty to list everyone.' },
          field: { type: 'string', description: 'Optional field label or key, e.g. "Cricket", "Film & Television", "Music".' },
          limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ query = '', field = '', limit } = {}) {
        const { people, FIELDS } = await import('./data/people.js');
        const q = norm(query);
        const f = norm(field);
        const matches = people
          .filter((p) => !f || norm(p.field) === f || norm(FIELDS[p.field]?.label) === f || norm(FIELDS[p.field]?.label).includes(f))
          .filter((p) => !q || q.split(/\s+/).every((w) => norm(`${p.name} ${p.role} ${p.summary} ${FIELDS[p.field]?.label}`).includes(w)))
          .slice(0, clampLimit(limit))
          .map((p) => ({
            name: p.name,
            field: FIELDS[p.field]?.label ?? p.field,
            role: p.role,
            born: p.born ?? null,
            ...(p.died ? { died: p.died } : {}),
            summary: p.summary,
            url: abs(`people/${p.slug}/`),
            markdown: abs(`people/${p.slug}/index.md`),
          }));
        return result({ count: matches.length, people: matches });
      },
    },
    {
      name: 'search_creators',
      description:
        'Search content creators from the Chandigarh Tricity (Chandigarh, Mohali, Panchkula) listed on Chandigarhcitylyf. Filter by words, niche (e.g. "Food & Cafés") or location. Returns name, handle, platform, niches, location, a short bio and the public profile link.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Name, @handle or topic words.' },
          niche: { type: 'string', description: 'Optional niche, e.g. "Food & Cafés", "Fashion", "Travel".' },
          location: { type: 'string', enum: ['Chandigarh', 'Mohali', 'Panchkula'] },
          limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ query = '', niche = '', location = '', limit } = {}) {
        const { creators } = await import('./data/creators.js');
        const q = norm(query).replace(/^@/, '');
        const n = norm(niche);
        const loc = norm(location);
        const matches = creators
          .filter((c) => !c.demo)
          .filter((c) => !loc || norm(c.location) === loc)
          .filter((c) => !n || [c.niche, ...(c.niches ?? [])].some((x) => norm(x).includes(n)))
          .filter((c) => !q || q.split(/\s+/).every((w) => norm(`${c.name} ${c.username} ${c.bio} ${(c.niches ?? []).join(' ')}`).includes(w)))
          .slice(0, clampLimit(limit))
          .map((c) => ({
            name: c.name,
            handle: c.username ? `@${c.username}` : null,
            platform: c.platform,
            profileUrl: c.profileUrl,
            niches: c.niches?.length ? c.niches : [c.niche],
            location: c.location,
            bio: c.bio,
          }));
        return result({ count: matches.length, directory: abs('creators/'), creators: matches });
      },
    },
    {
      name: 'list_upcoming_events',
      description:
        'List current and upcoming events in Chandigarh (concerts, festivals, shows, sports), soonest first, with dates, venue, category and the news source for each. Past events are never included.',
      inputSchema: {
        type: 'object',
        properties: {
          category: { type: 'string', description: 'Optional category words, e.g. "Concert".' },
          limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ category = '', limit } = {}) {
        const { upcomingEvents, EVENTS_REVIEWED } = await import('./data/events.js');
        const c = norm(category);
        const list = upcomingEvents(istToday())
          .filter((e) => !c || norm(e.category).includes(c))
          .slice(0, clampLimit(limit))
          .map((e) => ({
            title: e.title,
            dates: e.dateLabel,
            start: e.start,
            end: e.end,
            tentative: Boolean(e.tentative),
            venue: `${e.venue}, ${e.area}`,
            category: e.category,
            details: e.text,
            source: e.source?.url ?? null,
          }));
        return result({ lastChecked: EVENTS_REVIEWED, page: abs('events-in-chandigarh/'), count: list.length, events: list });
      },
    },
    {
      name: 'list_stories',
      description: 'List Chandigarhcitylyf’s published stories and city guides, newest first, optionally filtered by words or category.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string' },
          category: { type: 'string', description: 'e.g. "City Guides".' },
          limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        },
      },
      annotations: { readOnlyHint: true },
      async execute({ query = '', category = '', limit } = {}) {
        const { sortedArticles } = await import('./data/articles.js');
        const q = norm(query);
        const c = norm(category);
        const list = sortedArticles()
          .filter((a) => !c || norm(a.category).includes(c))
          .filter((a) => !q || q.split(/\s+/).every((w) => norm(`${a.title} ${a.excerpt} ${a.category}`).includes(w)))
          .slice(0, clampLimit(limit))
          .map((a) => ({
            title: a.title,
            category: a.category,
            published: a.published,
            summary: a.excerpt,
            sponsored: Boolean(a.sponsored),
            url: abs(`stories/${a.slug}/`),
            markdown: abs(`stories/${a.slug}/index.md`),
          }));
        return result({ count: list.length, stories: list });
      },
    },
    {
      name: 'get_contact_details',
      description:
        'Get Chandigarhcitylyf’s official contact details (email, phone, office address, social links) and the pages where businesses, creators and partners can send an inquiry. This tool does not send anything.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      async execute() {
        const { siteConfig } = await import('./config.js');
        const c = siteConfig.contact ?? {};
        return result({
          name: siteConfig.name,
          emails: c.emails ?? [],
          phones: (c.phones ?? []).map((p) => `+91 ${p.replace(/\D/g, '').slice(-10)}`),
          address: c.address?.lines?.join(', ') ?? null,
          social: siteConfig.social,
          inquiryPages: {
            businesses: abs('for-businesses/'),
            advertising: abs('advertise-with-us/'),
            creatorsAndPartners: abs('contact/'),
          },
          note: 'Inquiries are sent by a person filling in one of the forms on these pages.',
        });
      },
    },
  ];

  try {
    if (typeof mc.registerTool === 'function') tools.forEach((t) => mc.registerTool(t));
    else mc.provideContext({ tools });
  } catch (err) {
    console.warn('WebMCP: could not register tools', err);
  }
}
