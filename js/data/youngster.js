/**
 * @youngster_of_chandigarh — the Instagram page behind Chandigarhcitylyf.
 * Shown on /youngster-of-chandigarh/. Every number was read from Instagram's
 * public profile and official reel embeds on `checked`. To refresh: open the
 * profile, update the values and the date, then run `npm run build`.
 * Never estimate a value; round followers down.
 *
 * Media comes from the page's own reels and profile, saved on `checked`:
 * assets/images/youngster/ (logo, reel-<id>.webp covers, place photos taken
 * from reel DKHOS5Py5aj) and assets/videos/youngster-city.mp4 (silent clip
 * from the same reel). A new reel needs its own reel-<id>.webp cover.
 */
export const youngster = {
  handle: 'youngster_of_chandigarh',
  name: 'Tricity Youth',
  url: 'https://www.instagram.com/youngster_of_chandigarh/',
  checked: '2026-12-27',
  followers: 326000, // The profile shows 326K, the embeds 327K (rounded up)
  posts: 816,

  // Pinned reels. `likes` as shown on the embed.
  pinned: [
    { id: 'DIAl9uWSjVa', date: '2025-04-03', likes: 137144, title: 'Chandigarh’s 5 hidden temples' },
    { id: 'DEbs7oBy1Vx', date: '2025-01-04', likes: 125483, title: 'Top 5 tourist places near Chandigarh' },
    { id: 'DKHOS5Py5aj', date: '2025-05-26', likes: 56920, title: '10 underrated places every Chandigarhian must visit' },
  ],

  // The ten places named in the caption of reel DKHOS5Py5aj, in its order.
  places: [
    { name: 'Peacock Park', image: 'peacock-park', alt: 'A peacock standing in long grass', where: 'Sector 39' },
    { name: 'Sensory Park', image: 'sensory-park', alt: 'The Sensory Park sign in Punjabi, Hindi and English', where: 'Sector 22' },
    { name: 'Skate Park', image: 'skate-park', alt: 'Skaters in the concrete bowl at dusk', where: 'Sector 17' },
    { name: 'Sukhna Lake nature trail', image: 'sukhna-trail', alt: 'A deer beside the forest trail', where: 'Sector 1' },
    { name: 'Waste to Wonder Park', image: 'waste-to-wonder', alt: 'A robot sculpture built from scrap metal', where: 'Sector 48' },
    { name: 'Butterfly Park', image: 'butterfly-park', alt: 'The colourful Butterfly Park sign', where: 'Sector 26' },
    { name: 'Dhanas Lake', image: 'dhanas-lake', alt: 'Sunset over the lake and its fountains', where: 'Dhanas' },
    { name: 'Botanical Garden', image: 'botanical-garden', alt: 'A watchtower with a spiral staircase', where: 'Sarangpur' },
    { name: 'Tiranga Urban Park', image: 'tiranga-park', alt: 'Pink metal sculptures under the trees', where: 'Sector 17' },
    { name: 'The Underpass', image: 'underpass', alt: 'Two people dancing in the wide pedestrian underpass', where: 'Sector 17' },
  ],

  // Latest reels on the grid when checked, newest first.
  latest: [
    { id: 'DhcGDr_SBRB', date: '2026-12-26', title: 'Winter Carnival crowds', where: 'Shimla' },
    { id: 'DhZgMoaS9YC', date: '2026-12-25', title: 'Year-end shopping expo at Parade Ground', where: 'Chandigarh' },
    { id: 'DhYRlxyyKWt', date: '2026-12-25', title: 'Fomerah Greens lake launch', where: 'Tricity' },
    { id: 'DhYDJfFyQVX', date: '2026-12-25', title: 'A new Crocs store opens in Sector 9', where: 'Panchkula' },
    { id: 'DhNq6Z2yV-y', date: '2026-12-21', title: 'Christmas games at HopUp', where: 'Zirakpur' },
    { id: 'DhM9bONyfpM', date: '2026-12-20', title: 'Christmas carnival at Romeo Lane', where: 'Mohali' },
    { id: 'DhKCeB9ycIc', date: '2026-12-19', title: 'Timezone’s Christmas arcade offer', where: 'Tricity' },
    { id: 'DhHn2mbyc7Q', date: '2026-12-18', title: 'Winter shopping in Sector 22', where: 'Chandigarh' },
    { id: 'DhGSBMuSFsE', date: '2026-12-18', title: 'Movie ticket offer at Piccadily Square', where: 'Chandigarh' },
  ],

  // For the "how big is that" comparison.
  compare: {
    population: { value: 1055450, source: 'https://www.citypopulation.de/en/india/chandigarh/' }, // UT, 2011 census
    stadium: { value: 26950, source: 'https://en.wikipedia.org/wiki/I._S._Bindra_Stadium' },
  },
};
