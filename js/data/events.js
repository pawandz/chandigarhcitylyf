/**
 * Current and upcoming events in Chandigarh.
 *
 * Every entry needs a source a reader can check. Dates come from news reports
 * and official notices, as retrieved on 25 Dec 2026. Organisers change plans:
 * re-check before each update and bump EVENTS_REVIEWED.
 *
 * Fields:
 *   id, title, start / end (ISO date; end = last day, inclusive),
 *   dateLabel (shown as is), tentative (true while dates aren't confirmed),
 *   venue, area, category, text, source { label, url }
 *
 * Past events (end before today) are left out at build time and hidden in the
 * browser, so the list never shows something that's already over.
 */
export const EVENTS_REVIEWED = '2026-12-25';

export const events = [
  {
    id: 'chrysanthemum-show-2026',
    title: '39th Chrysanthemum Show',
    start: '2026-12-11',
    end: '2026-12-13',
    dateLabel: '11–13 Dec 2026',
    venue: 'Terraced Garden',
    area: 'Sector 33-B',
    category: 'Flowers & gardens',
    text: 'The Municipal Corporation’s annual winter flower show, with more than 270 varieties of chrysanthemums on display across the terraces. Free to walk in.',
    source: { label: 'The Tribune', url: 'https://www.tribuneindia.com/news/chandigarh/a-year-of-hard-work-blooms-at-chrysanthemum-show-in-chandigarh' },
  },
  {
    id: 'diljit-aura-2026',
    title: 'Diljit Dosanjh — Aura India Tour',
    start: '2026-12-12',
    end: '2026-12-12',
    dateLabel: '12 Dec 2026',
    venue: 'New PCA Stadium',
    area: 'New Chandigarh (Mullanpur)',
    category: 'Concert',
    text: 'The Chandigarh stop of Diljit Dosanjh’s seven-city Aura India Tour, added to the schedule in November. Ticketed — check the official ticketing partner for availability.',
    source: { label: 'NewsBytes', url: 'https://www.newsbytesapp.com/news/entertainment/dosanjh-adds-chandigarh-and-kolkata-stops-to-aura-india-tour/tldr' },
  },
  {
    id: 'new-year-eve-2026',
    title: 'New Year’s Eve in the city',
    start: '2026-12-31',
    end: '2026-12-31',
    dateLabel: '31 Dec 2026',
    venue: 'Sector 17 Plaza & Sector 22',
    area: 'City centre',
    category: 'Celebration',
    text: 'The city centre fills up for midnight walks, while hotels and clubs run ticketed parties. Last year police closed the inner roads of Sectors 17 and 22 to vehicles from 9.30 pm to 2 am — check Chandigarh Police advisories for this year’s plan.',
    source: { label: 'The Tribune (2025 arrangements)', url: 'https://www.tribuneindia.com/news/chandigarh/tricity-to-ring-in-2026-under-tight-security-live-concerts-parties-to-light-up-new-year-celebrations/' },
  },
  {
    id: 'lohri-2027',
    title: 'Lohri',
    start: '2027-01-14',
    end: '2027-01-14',
    dateLabel: '14 Jan 2027',
    venue: 'Across the Tricity',
    area: 'Neighbourhood bonfires',
    category: 'Festival',
    text: 'Punjab’s midwinter harvest festival: evening bonfires in sectors and housing societies, folk songs, and rewari, gajak and popcorn tossed into the fire.',
    source: { label: 'Chandigarh Life, citing Drik Panchang', url: 'https://chdlife.com/lohri-in-chandigarh/' },
  },
  {
    id: 'rose-festival-2027',
    title: '55th Rose Festival',
    start: '2027-02-19',
    end: '2027-03-31',
    dateLabel: 'Feb or Mar 2027 · dates to be announced',
    tentative: true,
    venue: 'Zakir Hussain Rose Garden',
    area: 'Sector 16',
    category: 'Flowers & gardens',
    text: 'Chandigarh’s biggest spring festival: three days of roses, music, folk dance, rangoli and photography contests, and the Rose Prince and Princess titles. The Municipal Corporation is planning it for early 2027 and will confirm dates closer to the time. Last year’s edition ran 20–22 February.',
    source: { label: 'The Tribune', url: 'https://www.tribuneindia.com/news/chandigarh/chandigarh-mc-proposes-to-spend-1-32-crore-on-rose-fest' },
  },
  {
    id: 'satinder-sartaaj-2026',
    title: 'Satinder Sartaaj — The Philosophy of Resonance',
    start: '2026-12-31',
    end: '2026-12-31',
    dateLabel: '31 Dec 2026, 9 pm',
    venue: 'DKG Landcorp',
    area: 'GMADA Aerocity, Mohali',
    category: 'Concert',
    text: 'A New Year’s Eve concert by the Punjabi singer and poet. Gates open at 8 pm. Ticketed, listed from ₹1,000 on District.',
    source: { label: 'Chandigarh Life concert calendar', url: 'https://chdlife.com/upcoming-concerts-chandigarh/' },
  },
  {
    id: 'lakhwinder-wadali-2027',
    title: 'Lakhwinder Wadali India Tour',
    start: '2027-01-09',
    end: '2027-01-09',
    dateLabel: '9 Jan 2027, 7.30 pm',
    venue: 'Omaxe International Trade Tower',
    area: 'New Chandigarh',
    category: 'Concert',
    text: 'The New Chandigarh stop of Lakhwinder Wadali’s India tour. Ticketed, listed from ₹499 on BookMyShow.',
    source: { label: 'Chandigarh Life concert calendar', url: 'https://chdlife.com/upcoming-concerts-chandigarh/' },
  },
  {
    id: 'sonu-nigam-2027',
    title: 'Sonu Nigam — The Revolution India Tour',
    start: '2027-02-06',
    end: '2027-02-06',
    dateLabel: '6 Feb 2027, 7 pm',
    venue: 'Nexus Elante Mall',
    area: 'Chandigarh',
    category: 'Concert',
    text: 'The Chandigarh stop of Sonu Nigam’s The Revolution India Tour. Ticketed, listed from ₹1,399 on District.',
    source: { label: 'Chandigarh Life concert calendar', url: 'https://chdlife.com/upcoming-concerts-chandigarh/' },
  },
  {
    id: 'khan-saab-2027',
    title: 'Khan Saab — Roohdari India Tour',
    start: '2027-02-14',
    end: '2027-02-14',
    dateLabel: '14 Feb 2027, 7 pm',
    venue: 'Venue to be announced',
    area: 'Chandigarh',
    category: 'Concert',
    text: 'The Chandigarh stop of Khan Saab’s Roohdari India Tour. Ticketed, listed from ₹999 on BookMyShow; check the listing for the venue.',
    source: { label: 'Chandigarh Life concert calendar', url: 'https://chdlife.com/upcoming-concerts-chandigarh/' },
  },
  {
    id: 'bangr-festival-2027',
    title: 'BANGR Festival',
    start: '2027-02-26',
    end: '2027-02-28',
    dateLabel: '26–28 Feb 2027',
    venue: 'Venue to be announced',
    area: 'Chandigarh',
    category: 'Concert',
    text: 'A three-day music festival. Ticketed, listed from ₹750 on BookMyShow; check the listing for the venue and line-up.',
    source: { label: 'Chandigarh Life concert calendar', url: 'https://chdlife.com/upcoming-concerts-chandigarh/' },
  },
];

/** Events that haven't finished by `today` (YYYY-MM-DD), soonest first. */
export const upcomingEvents = (today) =>
  events.filter((e) => e.end >= today).sort((a, b) => a.start.localeCompare(b.start));
