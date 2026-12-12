/**
 * Creator data — single source of truth for the homepage and directory.
 *
 * EDITORIAL LISTINGS. These are real, public Tricity creators, listed from
 * public sources (`sources`) as a directory of who to follow. They are NOT
 * members of the Chandigarhcitylyf network and have not endorsed it:
 * `listing: true` hides "Collaborate" buttons and shows a not-affiliated label.
 * Each creator was included only when two separate sources agreed on the
 * handle and the Chandigarh connection (checked 12 Dec 2026).
 *
 * Follower counts and engagement stay null: third-party trackers disagree,
 * and numbers are shown only from a verified, authorised source.
 * When a creator joins the network, set listing: false, verificationStatus
 * 'editorial-verified', and fill in what they've confirmed.
 *
 * Schema (unknown values stay null — never guess):
 *   id, name, username, platform, profileUrl, profileImage, niche, location,
 *   followerCount, engagementRate, verificationStatus ('editorial-listing' |
 *   'unverified' | 'editorial-verified' | 'api-verified'), source, sources
 *   [[label, url]], lastUpdated, featured, featuredOrder, collaborationAvailable,
 *   bio, niches, platforms, contentTypes, languages, services,
 *   collaborationPreferences, portfolio, listing, demo
 */
export const CREATORS_REVIEWED = '2026-12-12';

export const creators = [
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'jimmy-makkar',
    name: 'Jimmy Makkar',
    username: 'foodtalesofficial',
    platform: 'Instagram',
    profileUrl: 'https://www.instagram.com/foodtalesofficial/',
    niche: 'Food & Cafés',
    location: 'Chandigarh',
    featured: true,
    featuredOrder: 1,
    bio: 'One of Chandigarh’s longest-running food bloggers, posting about the city’s restaurants, cafés and food scene since 2008.',
    niches: [
      'Food & Cafés',
      'Reviews'
    ],
    platforms: [
      'Instagram'
    ],
    contentTypes: [
      'Photo',
      'Reels',
      'Reviews'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/creators-in-chandigarh/'
      ],
      [
        'Shoutlo',
        'https://www.shoutlo.com/articles/best-food-bloggers-in-chandigarh'
      ],
      [
        'CityWoofer interview',
        'https://www.citywoofer.com/blog/?p=8965'
      ]
    ],
    profileImage: 'assets/images/creators/jimmy-makkar.svg',
    source: 'Chandigarh Life, Shoutlo, CityWoofer interview'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'kashika-garg',
    name: 'Kashika Garg',
    username: 'swadishtdelights',
    platform: 'Instagram',
    profileUrl: 'https://www.instagram.com/swadishtdelights/',
    niche: 'Food & Cafés',
    location: 'Chandigarh',
    featured: true,
    featuredOrder: 2,
    bio: 'Food and travel reviews from around the Tricity, plus recipe reels and fusion dishes.',
    niches: [
      'Food & Cafés',
      'Travel & Local'
    ],
    platforms: [
      'Instagram'
    ],
    contentTypes: [
      'Reels',
      'Reviews'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/creators-in-chandigarh/'
      ],
      [
        'Shoutlo',
        'https://www.shoutlo.com/articles/best-food-bloggers-in-chandigarh'
      ]
    ],
    profileImage: 'assets/images/creators/kashika-garg.svg',
    source: 'Chandigarh Life, Shoutlo'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'shanika-khurmi',
    name: 'Shanika Khurmi',
    username: 'shanika.khurmi',
    platform: 'YouTube',
    profileUrl: 'https://www.youtube.com/@shanika.khurmi',
    niche: 'Fashion & Beauty',
    location: 'Chandigarh',
    featured: true,
    featuredOrder: 3,
    bio: 'Chandigarh-based lifestyle creator covering beauty, skincare, fashion and travel on YouTube and Instagram.',
    niches: [
      'Fashion & Beauty',
      'Lifestyle'
    ],
    platforms: [
      'YouTube',
      'Instagram'
    ],
    contentTypes: [
      'Long-form video',
      'Reels'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/youtubers-of-chandigarh/'
      ],
      [
        'Favikon',
        'https://www.favikon.com/blog/top-chandigarh-influencers'
      ]
    ],
    profileImage: 'assets/images/creators/shanika-khurmi.svg',
    source: 'Chandigarh Life, Favikon'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'harry-dutt',
    name: 'Harry Dutt',
    username: 'HarryDutt',
    platform: 'YouTube',
    profileUrl: 'https://www.youtube.com/@HarryDutt',
    niche: 'Property & Real Estate',
    location: 'Chandigarh',
    featured: true,
    featuredOrder: 4,
    bio: 'Property tours, builder reviews and sample flats across Chandigarh, Mohali, Panchkula, New Chandigarh and Kharar.',
    niches: [
      'Property & Real Estate'
    ],
    platforms: [
      'YouTube',
      'Instagram'
    ],
    contentTypes: [
      'Long-form video'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/youtubers-of-chandigarh/'
      ],
      [
        'Ghar.tv ranking',
        'https://www.ghar.tv/blog/indias-top-31-real-estate-youtube-channels-2025-edition/artid2095'
      ]
    ],
    profileImage: 'assets/images/creators/harry-dutt.svg',
    source: 'Chandigarh Life, Ghar.tv ranking'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'oye-foodie-singh',
    name: 'Amanpreet Singh (Oye Foodie Singh)',
    username: 'oyefoodiesingh',
    platform: 'Instagram',
    profileUrl: 'https://www.instagram.com/oyefoodiesingh/',
    niche: 'Food & Cafés',
    location: 'Chandigarh',
    featured: true,
    featuredOrder: 5,
    bio: 'Straight-talking street-food and restaurant reviews from around Chandigarh.',
    niches: [
      'Food & Cafés',
      'Reviews'
    ],
    platforms: [
      'Instagram',
      'YouTube'
    ],
    contentTypes: [
      'Reels',
      'Reviews'
    ],
    sources: [
      [
        'Shoutlo',
        'https://www.shoutlo.com/articles/best-food-bloggers-in-chandigarh'
      ],
      [
        'The Reel Stars',
        'https://www.thereelstars.com/health/food/top-5-chandigarh-influencers-to-follow-for-food-recommendations/'
      ],
      [
        'Chandigarh Life',
        'https://chdlife.com/youtubers-of-chandigarh/'
      ]
    ],
    profileImage: 'assets/images/creators/oye-foodie-singh.svg',
    source: 'Shoutlo, The Reel Stars, Chandigarh Life'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'the-dance-mafia',
    name: 'The Dance Mafia',
    username: 'thedancemafia',
    platform: 'YouTube',
    profileUrl: 'https://www.youtube.com/@TheDanceMafia',
    niche: 'Dance & Music',
    location: 'Mohali',
    featured: true,
    featuredOrder: 6,
    bio: 'A Tricity dance studio whose choreography videos reach a national audience on YouTube. Studios in Mohali and Chandigarh.',
    niches: [
      'Dance & Music'
    ],
    platforms: [
      'YouTube',
      'Instagram'
    ],
    contentTypes: [
      'Long-form video',
      'Reels'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/youtubers-of-chandigarh/'
      ],
      [
        'Fitpass studio listing',
        'https://fitpass.co.in/studio/the-dance-mafia-phase-7'
      ]
    ],
    profileImage: 'assets/images/creators/the-dance-mafia.svg',
    source: 'Chandigarh Life, Fitpass studio listing'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'prabhleen-nagra',
    name: 'Prabhleen Twinkle Nagra',
    username: 'foodiebliss09',
    platform: 'Instagram',
    profileUrl: 'https://www.instagram.com/foodiebliss09/',
    niche: 'Food & Cafés',
    location: 'Chandigarh',
    featured: false,
    bio: 'Food reviews across Chandigarh, Mohali and beyond, posting since 2016.',
    niches: [
      'Food & Cafés',
      'Reviews'
    ],
    platforms: [
      'Instagram'
    ],
    contentTypes: [
      'Photo',
      'Reviews'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/creators-in-chandigarh/'
      ],
      [
        'Shoutlo',
        'https://www.shoutlo.com/articles/best-food-bloggers-in-chandigarh'
      ]
    ],
    profileImage: 'assets/images/creators/prabhleen-nagra.svg',
    source: 'Chandigarh Life, Shoutlo'
  },
  {
    followerCount: null,
    engagementRate: null,
    verificationStatus: 'editorial-listing',
    lastUpdated: null,
    collaborationAvailable: null,
    languages: [],
    services: [],
    collaborationPreferences: null,
    portfolio: [],
    listing: true,
    demo: false,
    id: 'swati-khosla',
    name: 'Swati Khosla',
    username: 'thegirlinphulkari',
    platform: 'Instagram',
    profileUrl: 'https://www.instagram.com/thegirlinphulkari/',
    niche: 'Food & Cafés',
    location: 'Chandigarh',
    featured: false,
    bio: 'Punjab’s food culture, scenic getaways and everyday lifestyle.',
    niches: [
      'Food & Cafés',
      'City & Culture',
      'Travel & Local'
    ],
    platforms: [
      'Instagram'
    ],
    contentTypes: [
      'Photo',
      'Reels'
    ],
    sources: [
      [
        'Chandigarh Life',
        'https://chdlife.com/creators-in-chandigarh/'
      ],
      [
        'Shoutlo',
        'https://www.shoutlo.com/articles/best-food-bloggers-in-chandigarh'
      ]
    ],
    profileImage: 'assets/images/creators/swati-khosla.svg',
    source: 'Chandigarh Life, Shoutlo'
  }
];

export const NICHES = [
  'Food & Cafés',
  'Lifestyle',
  'Fashion & Beauty',
  'Travel & Local',
  'Entertainment & Comedy',
  'Photography & Video',
  'City & Culture',
  'Property & Real Estate',
  'Dance & Music',
];
export const PLATFORMS = ['Instagram', 'YouTube', 'Website'];
export const LOCATIONS = ['Chandigarh', 'Mohali', 'Panchkula'];
export const CONTENT_TYPES = ['Reels', 'Photo', 'Stories', 'Long-form video', 'Reviews'];

export const featuredCreators = () =>
  creators
    .filter((c) => c.featured)
    .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
    .slice(0, 6);
