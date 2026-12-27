/**
 * Chandigarhcitylyf site configuration.
 *
 * Shared by the browser (ES module) and the Node build script.
 * Every value that is `null` is an OUTSTANDING PRODUCTION SETTING —
 * the UI degrades honestly (it never pretends something works) until set.
 * See README.md → "Production configuration checklist".
 */
export const siteConfig = {
  name: 'Chandigarhcitylyf',
  tagline: 'Where Chandigarh Connects.',
  supportingTagline: 'Local Stories. Real Creators. Bigger Impact.',

  // Final canonical origin (no trailing slash). Used for canonical URLs,
  // Open Graph, sitemap.xml, llms.txt and the Markdown copies. The live site
  // is chandigarhcitylyf.com on Hostinger (auto-deployed from GitHub); the
  // github.io copy points its canonical URLs here too.
  siteUrl: 'https://chandigarhcitylyf.com',

  // Path the site is served from. '/' for a custom domain,
  // '/<repo-name>/' for a GitHub Pages project URL. Only 404.html needs it,
  // every other page uses relative links.
  basePath: '/',

  // Google Analytics 4 Measurement ID, e.g. 'G-ABC123XYZ9' (GA → Admin →
  // Data streams → your web stream). null = no analytics code on the site.
  // When set, the tag loads on every page and the Privacy Policy says so.
  gaMeasurementId: 'G-MWHT5N2ZJS',

  // Google Tag Manager container ID, e.g. 'GTM-XXXXXXX' (tagmanager.google.com).
  // When set, the GTM snippet loads on every page. Add a GA4 tag inside
  // GTM only if gaMeasurementId is null, or visits count twice.
  gtmContainerId: 'GTM-M78DKCVN',

  // While true, a discreet "Preview build" notice is shown site-wide.
  previewBuild: true,

  // Official contact details, shown in the footer, /contact/, /info/,
  // structured data and form fallback messages. Phones are 10-digit Indian
  // mobile numbers; the +91 prefix is added automatically for tel: links.
  contact: {
    emails: ['info@chandigarhcitylyf.com'],
    phones: ['9888881405', '9988328149'],
    // Office address. `lines` is what the site shows; the other fields feed
    // schema.org PostalAddress. Set to null to hide it everywhere.
    address: {
      lines: ['Cabin No. 225, 2nd Floor, SCO 333-334', 'Sector 35-B (above Yes Bank)', 'Chandigarh 160022'],
      streetAddress: 'Cabin No. 225, 2nd Floor, SCO 333-334, Sector 35-B (above Yes Bank)',
      addressLocality: 'Chandigarh',
      addressRegion: 'Chandigarh',
      postalCode: '160022',
      addressCountry: 'IN',
    },
  },
  social: {
    instagram: 'https://www.instagram.com/chandigarhcitylyf/',
    youtube: 'https://www.youtube.com/@chandigarhcitylyf',
    x: 'https://x.com/chdcitylyf',
    facebook: 'https://www.facebook.com/profile.php?id=100068695766069',
    quora: 'https://www.quora.com/profile/Chandigarhcitylyf',
  },

  // All forms post to FormSubmit (formsubmit.co), which emails each
  // submission to the first address and copies the others (formCc).
  // ACTIVATION: the first submission triggers a one-time "Activate Form"
  // email to pawan1985chd@gmail.com — click it, then submissions flow.
  // FormSubmit then emails a random string; replace the address in the URL
  // with it (…/ajax/<random-string>) to keep the inbox out of the source.
  forms: {
    business: 'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
    creator: 'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
    partner: 'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
    advertise: 'https://formsubmit.co/ajax/pawan1985chd@gmail.com',
  },
  formCc: ['vikas1999chd@gmail.com'],

  // Optional serverless endpoint that returns verified creator metrics
  // (see serverless/instagram-business-discovery/). Never put tokens here.
  creatorsApiEndpoint: null,
  creatorsApiTimeoutMs: 6000,

  // Campaign packages: prices are configurable, never invented.
  // Set `from` to a number (INR) to display "From ₹X"; null shows "Custom quote".
  packages: {
    starter: { from: null },
    growth: { from: null },
    signature: { from: null },
  },
};
