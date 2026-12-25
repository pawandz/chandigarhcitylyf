/**
 * Build inputs for the site's MCP server (mcp.php, served at /mcp):
 *   mcp-data.json                       tool definitions and the records they search
 *   .well-known/mcp/server-card.json    discovery card (SEP-1649)
 * Tool names, descriptions and schemas come from js/webmcp.js.
 */
import { siteConfig } from '../js/config.js';
import { tools } from '../js/webmcp.js';
import { people, FIELDS } from '../js/data/people.js';
import { creators } from '../js/data/creators.js';
import { events, EVENTS_REVIEWED } from '../js/data/events.js';
import { sortedArticles } from '../js/data/articles.js';

const url = (path) => `${siteConfig.siteUrl}/${path}`;
const serverInfo = { name: 'chandigarhcitylyf', title: siteConfig.name, version: '1.0.0' };
const capabilities = { tools: {} };
const description =
  'Read-only lookups over Chandigarhcitylyf: famous people from Chandigarh, Tricity content creators, upcoming events, stories and contact details.';
const endpoint = url('mcp');

export const serverCard = {
  name: serverInfo.name,
  title: serverInfo.title,
  version: serverInfo.version,
  description,
  websiteUrl: url(''),
  serverInfo,
  endpoint,
  transport: { type: 'streamable-http', endpoint },
  remotes: [{ type: 'streamable-http', url: endpoint }],
  authentication: { required: false },
  capabilities,
  tools: tools.map(({ name, description: d, inputSchema }) => ({ name, description: d, inputSchema })),
};

/** Same record shapes as the tools in js/webmcp.js return. */
export async function mcpData() {
  // Run the contact tool itself, then swap the build machine's file URLs for site URLs.
  const contact = await tools.find((t) => t.name === 'get_contact_details').execute();
  const localRoot = new URL('../', import.meta.url).href;
  return {
    serverInfo,
    capabilities,
    instructions: description,
    tools: tools.map(({ name, description: d, inputSchema, annotations }) => ({ name, description: d, inputSchema, annotations })),
    people: people.map((p) => ({
      name: p.name,
      field: FIELDS[p.field]?.label ?? p.field,
      role: p.role,
      born: p.born ?? null,
      ...(p.died ? { died: p.died } : {}),
      summary: p.summary,
      url: url(`people/${p.slug}/`),
      markdown: url(`people/${p.slug}/index.md`),
    })),
    creators: creators
      .filter((c) => !c.demo)
      .map((c) => ({
        name: c.name,
        handle: c.username ? `@${c.username}` : null,
        platform: c.platform,
        profileUrl: c.profileUrl,
        niches: c.niches?.length ? c.niches : [c.niche],
        location: c.location,
        bio: c.bio,
      })),
    creatorsPage: url('creators/'),
    events: [...events]
      .sort((a, b) => a.start.localeCompare(b.start))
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
      })),
    eventsReviewed: EVENTS_REVIEWED,
    eventsPage: url('events-in-chandigarh/'),
    stories: sortedArticles().map((a) => ({
      title: a.title,
      category: a.category,
      published: a.published,
      summary: a.excerpt,
      sponsored: Boolean(a.sponsored),
      url: url(`stories/${a.slug}/`),
      markdown: url(`stories/${a.slug}/index.md`),
    })),
    contact: JSON.parse(contact.content[0].text.replaceAll(localRoot, url(''))),
  };
}
