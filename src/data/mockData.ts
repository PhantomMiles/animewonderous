// export interface Product {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   currency: string;
//   images: string[];
//   category: string;
//   stock: number;
//   rating: number;
//   tags?: string[];
// }

// export interface Event {
//   id: string;
//   title: string;
//   description: string;
//   date: string;
//   location: string;
//   image: string;
//   price: number;
//   category: string;
//   status: 'upcoming' | 'past';
//   tags?: string[];
// }

// export interface ForumPost {
//   id: string;
//   author: {
//     name: string;
//     avatar: string;
//     verified?: boolean;
//   };
//   title: string;
//   body: string;
//   category: string;
//   createdAt: string;
//   replies: number;
//   likes: number;
// }

// export interface Community {
//   id: string;
//   name: string;
//   description: string;
//   avatar: string;
//   banner: string;
//   memberCount: number;
//   verified: boolean;
//   tags: string[];
// }

// export const PRODUCTS: Product[] = [
//   {
//     id: '1',
//     name: 'Oaloelas Chronicles: Rise of the Starlite',
//     description: 'High-quality action figure with intricate details. This premium collectible features hand-painted accents and multiple articulation points.',
//     price: 125000,
//     currency: '₦',
//     images: [
//       'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=500',
//       'https://images.unsplash.com/photo-1608889175123-8ee362201f81?q=80&w=500',
//       'https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?q=80&w=500',
//       'https://images.unsplash.com/photo-1560439514-4e9645039924?q=80&w=500'
//     ],
//     category: 'Figures',
//     stock: 12,
//     rating: 4.5,
//     tags: ['New', 'Exclusive']
//   },
//   {
//     id: '2',
//     name: 'Kiso Tsugyu Mighty',
//     description: 'Limited edition collectable statue. A masterpiece of craftsmanship depicting the legendary Kiso Tsugyu in a dynamic battle pose.',
//     price: 85000,
//     currency: '₦',
//     images: [
//       'https://images.unsplash.com/photo-1559535332-db9971090158?q=80&w=500',
//       'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=500'
//     ],
//     category: 'Statues',
//     stock: 5,
//     rating: 4.8
//   },
//   {
//     id: '3',
//     name: 'Rake Guaire Nurn Hoody',
//     description: 'Authentic anime apparel made with premium cotton. High-density embroidery and custom oversized fit for ultimate comfort.',
//     price: 35000,
//     currency: '₦',
//     images: [
//       'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=500',
//       'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=500'
//     ],
//     category: 'Apparel',
//     stock: 25,
//     rating: 4.2
//   },
//   {
//     id: '4',
//     name: 'Spiva Goordane OST',
//     description: 'Official soundtrack CD with bonus tracks and a limited edition 24-page art booklet featuring conceptual sketches.',
//     price: 15000,
//     currency: '₦',
//     images: [
//       'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=500',
//       'https://images.unsplash.com/photo-1514894780063-58787a8f8b4c?q=80&w=500'
//     ],
//     category: 'Media',
//     stock: 50,
//     rating: 4.9
//   }
// ];

// export const EVENTS: Event[] = [
//   {
//     id: '1',
//     title: 'Comiket 102 Anime Expo',
//     description: 'The biggest anime event of the year returns. Join for three days of cosplay, panels, and exclusive early-access screenings.',
//     date: 'Oct 14, 2026',
//     location: 'Lagos Landmark Center',
//     image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=800',
//     price: 15000,
//     category: 'Exhibition',
//     status: 'upcoming'
//   },
//   {
//     id: '2',
//     title: 'World Cosplay Summit',
//     description: 'Global cosplay competition and parade. Watch the finest creators from across the continent compete for the crown.',
//     date: 'Nov 02, 2026',
//     location: 'Abuja International Conference Center',
//     image: 'https://images.unsplash.com/photo-1533481406255-7a699c723440?q=80&w=800',
//     price: 10000,
//     category: 'Performance',
//     status: 'upcoming'
//   }
// ];

// export const FORUM_POSTS: ForumPost[] = [
//   {
//     id: '1',
//     author: {
//       name: 'AnimeLover99',
//       avatar: 'https://i.pravatar.cc/150?u=1',
//       verified: true
//     },
//     title: 'Who else is excited for the new season of Oaloelas?',
//     body: 'The trailer just dropped and it looks absolutely stunning! The animation quality has improved so much.',
//     category: 'General',
//     createdAt: '2 hours ago',
//     replies: 156,
//     likes: 1200
//   },
//   {
//     id: '2',
//     author: {
//       name: 'OtakuPrime',
//       avatar: 'https://i.pravatar.cc/150?u=2'
//     },
//     title: 'The best way to watch anime: Subs vs Dubs',
//     body: 'Let\'s settle this once and for all. What do you prefer and why?',
//     category: 'Discussions',
//     createdAt: '5 hours ago',
//     replies: 452,
//     likes: 890
//   }
// ];

// export const COMMUNITIES: Community[] = [
//   {
//     id: '1',
//     name: 'Starlite Knights',
//     description: 'A community dedicated to the Oaloelas series.',
//     avatar: 'https://images.unsplash.com/photo-1560169897-bb334ee5babc?q=80&w=200',
//     banner: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800',
//     memberCount: 15400,
//     verified: true,
//     tags: ['Series', 'Official']
//   },
//   {
//     id: '2',
//     name: 'Cosplay Creators',
//     description: 'Tips, tricks, and showcases of amazing cosplay.',
//     avatar: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=200',
//     banner: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800',
//     memberCount: 8200,
//     verified: false,
//     tags: ['Art', 'Community']
//   }
// ];

// export interface EventItem {
//   id: string;
//   title: string;
//   date: string;
//   location: string;
//   category: string;
//   price: number;
//   image: string;
//   description: string;
// }

// export const EVENTS: EventItem[] = [
//   {
//     id: 'shibuya-fest-3',
//     title: 'Shibuya Fest 3.0',
//     date: 'December 2026',
//     location: 'Enugu, Nigeria',
//     category: 'Anime & Cosplay',
//     price: 3000,
//     image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200',
//     description:
//       'Enugu’s premier gaming, cosplay, and Japanese pop-culture festival returning for its third monumental edition.',
//   },
//   {
//     id: 'coden-2027',
//     title: 'CODEN (Call of Duty Enugu)',
//     date: 'August 2027',
//     location: 'Across Enugu Universities, Enugu',
//     category: 'Esports & Gaming',
//     price: 3000,
//     image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200',
//     description:
//       'Inter-university esports tournament and gaming convention taking place across tertiary campuses in Enugu.',
//   },
// ];

// export const ENUGU_UNIVERSITIES = [
//   {
//     name: 'University of Nigeria, Nsukka & Enugu Campus (UNN / UNEC)',
//     location: 'Nsukka & Independence Layout, Enugu',
//     role: 'Main Campus Hub & Finals Stage',
//   },
//   {
//     name: 'Enugu State University of Science and Technology (ESUT)',
//     location: 'Agbani, Enugu',
//     role: 'Esports Qualifiers Arena',
//   },
//   {
//     name: 'Godfrey Okoye University (GOUNI)',
//     location: 'Thinkers Corner / Ugwuomu-Nike, Enugu',
//     role: 'Tech & Gaming Innovation Center',
//   },
//   {
//     name: 'Coal City University (CCU)',
//     location: 'Independence Layout, Enugu',
//     role: 'Console & Fighter Stage',
//   },
//   {
//     name: 'Caritas University',
//     location: 'Amorji-Nike, Enugu',
//     role: 'Qualifiers Arena',
//   },
//   {
//     name: 'Institute of Management and Technology (IMT)',
//     location: 'Independence Layout, Enugu',
//     role: 'Exhibition & Merch Pavilion',
//   },
// ];

// export const ANIME_TICKET_TIERS = [
//   {
//     id: 'solo-leveling',
//     title: 'Solo Hunter Pass',
//     animeTheme: 'Solo Leveling / Ronin',
//     capacity: '1 Person (Solo)',
//     groupSize: 1,
//     price: 3000,
//     perks: [
//       '1x General Admission Pass',
//       'Access to main stages & gaming free-play zone',
//       'Standard event badge & lanyard',
//     ],
//   },
//   {
//     id: 'tag-team-duo',
//     title: 'Dual Wielder Duo Pass',
//     animeTheme: 'Jujutsu Kaisen / Tag-Team',
//     capacity: '2 People (Duo)',
//     groupSize: 2,
//     price: 5500,
//     perks: [
//       'Passes for 2 attendees',
//       '10% discount at official merch booths',
//       'Matching themed wristbands',
//     ],
//   },
//   {
//     id: 'genin-trio',
//     title: 'Genin Squad Pass',
//     animeTheme: 'Naruto / Team 7',
//     capacity: '3 People (Trio)',
//     groupSize: 3,
//     price: 8000,
//     perks: [
//       'Passes for 3 attendees',
//       'Priority queue for tournament registration',
//       '1x Group photobooth voucher',
//     ],
//   },
//   {
//     id: 'kage-council',
//     title: 'Five Kage Council Pass',
//     animeTheme: 'Naruto / Kage Squad',
//     capacity: '4 - 5 People (Squad)',
//     groupSize: 5,
//     price: 12500,
//     perks: [
//       'Passes for up to 5 attendees',
//       'Free energy drink & refreshment pack',
//       'Reserved VIP seating at tournament finals',
//     ],
//   },
//   {
//     id: 'hashira-brigade',
//     title: 'Hashira Brigade Pass',
//     animeTheme: 'Demon Slayer / Hashira',
//     capacity: '6 - 8 People (Guild)',
//     groupSize: 8,
//     price: 19000,
//     perks: [
//       'Passes for up to 8 attendees',
//       'Cosplay runway showcase priority seating',
//       'Dedicated group lounge seat',
//     ],
//   },
//   {
//     id: 'overlord-legion',
//     title: 'Overlord Legion Pass',
//     animeTheme: 'Overlord / Guild of 10',
//     capacity: '10 People (Full Guild)',
//     groupSize: 10,
//     price: 24000,
//     perks: [
//       'Full passes for 10 attendees',
//       'Reserved VIP lounge booth & drinks bucket',
//       'Exclusive commemorative event poster pack',
//       'Fast-track tournament registration for all 10 members',
//     ],
//   },
// ];
// ==========================================
// TYPE DEFINITIONS & INTERFACES
// ==========================================

// ==========================================
// TYPE DEFINITIONS & INTERFACES
// ==========================================

export interface EventItem {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  price: number;
  image: string;
  description: string;
  featured?: boolean;
  hasUniversityHubs?: boolean; // Flag for CODEN inter-university participation
}

export interface UniversityItem {
  name: string;
  location: string;
  role: string;
}

export interface TicketTierItem {
  id: string;
  title: string;
  theme: string; // Anime theme or COD theme
  capacity: string;
  groupSize: number;
  price: number;
  perks: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  joinedDate: string;
  phone?: string;
  location?: string;
}

export interface OrderItem {
  id: string;
  eventName: string;
  date: string;
  tierName: string;
  quantity: number;
  totalPrice: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
}

export interface UserTicket {
  id: string;
  eventId: string;
  eventTitle: string;
  tierName: string;
  qrCodeUrl: string;
  eventDate: string;
  venue: string;
  status: 'Valid' | 'Used' | 'Expired';
}

export interface CategoryItem {
  id: string;
  label: string;
  count: number;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  currency: string;
  rating: number;
  images: string[];
  description: string;
  stock: number;
  tags?: string[];
  isPublished?: boolean;
}

export interface CommunityItem {
  id: string;
  name: string;
  avatar: string;
  banner: string;
  verified: boolean;
  memberCount: number;
  tags: string[];
  description: string;
}

export interface ForumPostAuthor {
  name: string;
  avatar: string;
  verified?: boolean;
}

export interface ForumPostItem {
  id: string;
  title: string;
  body: string;
  category: string;
  createdAt: string;
  replies: number;
  likes: number;
  author: ForumPostAuthor;
}

// ==========================================
// CATEGORIES DATA
// ==========================================

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', label: 'All Events', count: 2 },
  { id: 'anime-cosplay', label: 'Anime & Cosplay', count: 1 },
  { id: 'esports-gaming', label: 'Esports & Gaming', count: 1 },
];

// ==========================================
// EVENTS DATA
// ==========================================

export const EVENTS: EventItem[] = [
  {
    id: 'shibuya-fest-3',
    title: 'Shibuya Fest 3.0',
    date: 'December 13, 2026',
    location: 'Enugu, Nigeria',
    category: 'Anime & Cosplay',
    price: 2000,
    image: '/bg-img/shibuya-fest-3.0.jpg',
    description:
      'Enugu’s premier gaming, cosplay, and Japanese pop-culture festival returning for its third monumental edition.',
    featured: true,
    hasUniversityHubs: false,
  },
  {
    id: 'coden-2027',
    title: 'CODEN (Call of Duty Enugu)',
    date: 'August 2027',
    location: 'Across Enugu Universities, Enugu',
    category: 'Esports & Gaming',
    price: 3000,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200',
    description:
      'Inter-university Call of Duty esports tournament and gaming convention taking place across tertiary campuses in Enugu.',
    featured: true,
    hasUniversityHubs: true,
  },
];

// ==========================================
// CODEN SPECIFIC: ENUGU UNIVERSITIES PARTICIPATION
// ==========================================

export const CODEN_ENUGU_UNIVERSITIES: UniversityItem[] = [
  {
    name: 'University of Nigeria, Nsukka & Enugu Campus (UNN / UNEC)',
    location: 'Nsukka & Independence Layout, Enugu',
    role: 'Main Campus Hub & Tournament Finals Stage',
  },
  {
    name: 'Enugu State University of Science and Technology (ESUT)',
    location: 'Agbani, Enugu',
    role: 'Esports Qualifiers Arena',
  },
  {
    name: 'Godfrey Okoye University (GOUNI)',
    location: 'Thinkers Corner / Ugwuomu-Nike, Enugu',
    role: 'Tech & Gaming Innovation Center',
  },
  {
    name: 'Coal City University (CCU)',
    location: 'Independence Layout, Enugu',
    role: 'Console & Fighter Stage',
  },
  {
    name: 'Caritas University',
    location: 'Amorji-Nike, Enugu',
    role: 'Qualifiers Arena',
  },
  {
    name: 'Institute of Management and Technology (IMT)',
    location: 'Independence Layout, Enugu',
    role: 'Exhibition & Merch Pavilion',
  },
];

export const ENUGU_UNIVERSITIES = CODEN_ENUGU_UNIVERSITIES;

// ==========================================
// SHIBUYA FEST 3.0: ANIME TICKET TIERS
// ==========================================

export const ANIME_TICKET_TIERS: TicketTierItem[] = [
  {
    id: 'solo-leveling',
    title: 'Early Bird',
    theme: 'Early Bird Admission',
    capacity: '1 Person',
    groupSize: 1,
    price: 2000,
    perks: ['General admission'],
  },
  {
    id: 'tag-team-duo',
    title: 'Regular',
    theme: 'General Admission',
    capacity: '1 Person',
    groupSize: 1,
    price: 3000,
    perks: ['General admission'],
  },
  {
    id: 'genin-trio',
    title: 'VIP',
    theme: 'VIP Admission',
    capacity: '1 Person',
    groupSize: 1,
    price: 7000,
    perks: ['VIP admission'],
  },
  {
    id: 'kage-council',
    title: 'Squad Pass',
    theme: 'Squad Admission',
    capacity: 'Up to 5 People',
    groupSize: 5,
    price: 10000,
    perks: ['Admission for up to 5 attendees'],
  },
];

// ==========================================
// CODEN: CALL OF DUTY THEMED TICKET TIERS
// ==========================================

export const CODEN_TICKET_TIERS: TicketTierItem[] = [
  {
    id: 'recruit-solo',
    title: 'Recruit Operator Pass',
    theme: 'Bootcamp / Lone Wolf',
    capacity: '1 Person (Solo)',
    groupSize: 1,
    price: 3000,
    perks: [
      '1x General Admission Pass to Campus Qualifiers & Main Stage',
      'Access to Free-Play LAN Arena & VR Zone',
      'Official CODEN Dog Tag & Player Badge',
    ],
  },
  {
    id: 'duo-gunfight',
    title: 'Gunfight Duo Pass',
    theme: 'Modern Warfare / 2v2',
    capacity: '2 People (Duo)',
    groupSize: 2,
    price: 5500,
    perks: [
      'Passes for 2 Operators',
      'Fast-track registration for 2v2 Gunfight Side-Tournaments',
      'Co-op Gaming Lanyard & Wristbands',
    ],
  },
  {
    id: 'trio-resurgence',
    title: 'Resurgence Trio Pass',
    theme: 'Warzone / Fireteam Trio',
    capacity: '3 People (Trio)',
    groupSize: 3,
    price: 8000,
    perks: [
      'Passes for 3 Fireteam Members',
      'Guaranteed spot in Warzone Resurgence Community Bracket',
      '1x Squad Photobooth Voucher',
    ],
  },
  {
    id: 'taskforce-squad',
    title: 'Search & Destroy Squad Pass',
    theme: 'Task Force 141 / 5v5 Competitive',
    capacity: '4 - 5 People (Squad)',
    groupSize: 5,
    price: 12500,
    perks: [
      'Full Passes for up to 5 Squad Members',
      'Priority Seeding in Inter-University COD Championship Qualifiers',
      'Reserved Front-Row Seating at Main Stage Finals',
      'Complimentary Energy Drink & Refreshment Pack',
    ],
  },
  {
    id: 'veteran-platoon',
    title: 'Warzone Veteran Platoon Pass',
    theme: 'Platoon / Battalion',
    capacity: '6 - 8 People (Platoon)',
    groupSize: 8,
    price: 18000,
    perks: [
      'Passes for up to 8 Platoon Members',
      'Access to Dedicated VIP Gaming Lounge',
      '15% Off Official CODEN Esports Jersey & Merch',
      'Exclusive Platoon Photo & Trophy Stage Access',
    ],
  },
  {
    id: 'tactical-nuke',
    title: 'Tactical Nuke Command Pass',
    theme: 'Killstreak / Command Guild',
    capacity: '10 People (Full Guild)',
    groupSize: 10,
    price: 25000,
    perks: [
      'Full VIP Passes for 10 Guild Members',
      'Private VIP Console/PC Station Room',
      'Meet & Greet with Pro COD Streamers & University Captains',
      'Exclusive Commemorative CODEN Poster Pack & Swag Box',
      'Express Entry Across All University Venue Gates',
    ],
  },
];

// ==========================================
// STORE & SHOP PRODUCTS DATA
// ==========================================

type DraftMerchListing = [id: string, name: string, category: string, price: number, franchise: string, productType: string];

const DRAFT_MERCH_LISTINGS: DraftMerchListing[] = [
  ['draft-tee-oversized-anime', 'Anime Graphic T-Shirt Men Oversized', 'Apparel', 12999, 'Anime', 'oversized graphic tee'],
  ['draft-tee-naruto-akatsuki', 'Naruto Akatsuki Oversized T-Shirt', 'Apparel', 15000, 'Naruto Shippuden', 'oversized streetwear tee'],
  ['draft-tee-jjk-gojo', 'Jujutsu Kaisen Gojo Graphic T-Shirt', 'Apparel', 15000, 'Jujutsu Kaisen', 'graphic tee'],
  ['draft-tee-one-piece-luffy', 'One Piece Luffy Graphic T-Shirt', 'Apparel', 15000, 'One Piece', 'graphic tee'],
  ['draft-jersey-anime-football', 'Anime Football Jersey', 'Apparel', 25000, 'Anime', 'football jersey'],
  ['draft-jersey-anime-baseball', 'Anime Baseball Jersey', 'Apparel', 25000, 'Anime', 'baseball jersey'],
  ['draft-shirt-compression', 'Anime Compression Shirt Men', 'Apparel', 18000, 'Naruto Shippuden', 'compression shirt'],
  ['draft-hoodie-akatsuki', 'Naruto Akatsuki Hoodie', 'Apparel', 30000, 'Naruto Shippuden', 'hoodie'],
  ['draft-jacket-varsity', 'Anime Varsity Jacket Unisex', 'Apparel', 45000, 'Anime', 'varsity jacket'],
  ['draft-sweatshirt-demon-slayer', 'Demon Slayer Oversized Sweatshirt', 'Apparel', 20000, 'Demon Slayer', 'oversized sweatshirt'],
  ['draft-cap-itachi', 'Itachi Embroidered Anime Baseball Cap', 'Apparel', 7500, 'Naruto Shippuden', 'baseball cap'],
  ['draft-beanie-akatsuki', 'Akatsuki Anime Knit Beanie', 'Apparel', 7500, 'Naruto Shippuden', 'knit beanie'],
  ['draft-keychain-acrylic', 'Anime Acrylic Pendant Keychain', 'Accessories', 5000, 'Anime', 'acrylic keychain'],
  ['draft-keychain-metal', 'Anime Metal Character Keychain', 'Accessories', 5000, 'One Piece', 'metal keychain'],
  ['draft-necklace-akatsuki', 'Naruto Akatsuki Cross Necklace', 'Accessories', 5000, 'Naruto Shippuden', 'pendant necklace'],
  ['draft-necklace-pendant-men', 'Anime Pendant Necklace for Men', 'Accessories', 6000, 'Solo Leveling', 'pendant necklace'],
  ['draft-bracelet-wristband', 'Anime Bracelet Wristband Set', 'Accessories', 3500, 'Jujutsu Kaisen', 'wristband set'],
  ['draft-ring-stainless', 'Anime Stainless Steel Ring', 'Accessories', 2500, 'Naruto Shippuden', 'stainless steel ring'],
  ['draft-stickers-vinyl-waterproof', 'Anime Waterproof Vinyl Stickers', 'Accessories', 3000, 'Anime', 'waterproof sticker set'],
  ['draft-stickers-pack-50', 'Anime Sticker Pack 50 Pieces', 'Accessories', 5000, 'Anime', '50-piece sticker pack'],
  ['draft-stickers-pack-100', 'Anime Sticker Pack 100 Pieces', 'Accessories', 8000, 'Anime', '100-piece sticker pack'],
  ['draft-bag-tote', 'Anime Graphic Tote Bag', 'Accessories', 8000, 'Studio Ghibli', 'canvas tote bag'],
  ['draft-bag-backpack', 'Anime School Backpack', 'Accessories', 20000, 'One Piece', 'school backpack'],
  ['draft-wallet-men', 'Anime Wallet for Men', 'Accessories', 7500, 'Naruto Shippuden', 'folding wallet'],
  ['draft-phone-case-anime', 'Anime Character Phone Case', 'Accessories', 5000, 'Jujutsu Kaisen', 'phone case'],
  ['draft-airpods-case-anime', 'Anime AirPods Protective Case', 'Accessories', 5000, 'Demon Slayer', 'earbud case'],
  ['draft-tumbler-anime', 'Anime Water Bottle Tumbler', 'Home & Lifestyle', 12000, 'One Piece', 'drink tumbler'],
  ['draft-poster-canvas-anime', 'Anime Wall Poster Canvas Print', 'Posters & Art', 20000, 'Demon Slayer', 'canvas wall print'],
  ['draft-poster-manga-panel', 'Anime Manga Panel Framed Poster', 'Posters & Art', 30000, 'One Piece', 'framed manga-panel print'],
  ['draft-stand-acrylic-gojo', 'Jujutsu Kaisen Gojo Acrylic Stand Figure', 'Collectibles', 8000, 'Jujutsu Kaisen', 'acrylic standee'],
  ['draft-figure-pvc-naruto', 'Naruto PVC Action Figure', 'Collectibles', 15000, 'Naruto Shippuden', 'PVC figure'],
  ['draft-figure-model-luffy', 'One Piece Luffy Figure Model Toy', 'Collectibles', 12000, 'One Piece', 'display figure model'],
  ['draft-plush-anya', 'Spy x Family Anya Plush Doll', 'Collectibles', 15000, 'Spy x Family', 'plush doll'],
  ['draft-figure-pop-goku', 'Dragon Ball Goku Vinyl Collectible Figure', 'Collectibles', 20000, 'Dragon Ball', 'vinyl collectible figure'],
  ['draft-cosplay-costume-demon-slayer', 'Demon Slayer Cosplay Costume Set', 'Cosplay', 35000, 'Demon Slayer', 'cosplay costume'],
  ['draft-cosplay-akatsuki-cloak', 'Naruto Akatsuki Cloak Cosplay Costume', 'Cosplay', 35000, 'Naruto Shippuden', 'cloak costume'],
  ['draft-cosplay-wig', 'Anime Cosplay Wig', 'Cosplay', 18000, 'My Hero Academia', 'cosplay wig'],
  ['draft-cosplay-headband-naruto', 'Naruto Konoha Headband Cosplay Prop', 'Cosplay', 5000, 'Naruto Shippuden', 'forehead protector'],
  ['draft-keychain-katana', 'Anime Katana Mini Keychain', 'Accessories', 5000, 'Demon Slayer', 'sword keychain'],
  ['draft-sword-display', 'Anime Sword Model Decoration', 'Cosplay', 35000, 'Bleach', 'display sword replica'],
  ['draft-kunai-replica', 'Naruto Kunai Cosplay Prop Set', 'Cosplay', 15000, 'Naruto Shippuden', 'kunai prop set'],
  ['draft-led-light-naruto', 'Naruto Anime LED Night Light', 'Home & Lifestyle', 18000, 'Naruto Shippuden', 'LED night light'],
  ['draft-mousepad-anime-xxl', 'Anime XXL Gaming Mouse Pad Desk Mat', 'Gaming & Desk', 10000, 'Blue Lock', 'extended desk mat'],
  ['draft-manga-demon-slayer', 'Demon Slayer Manga Volume', 'Manga & Media', 8000, 'Demon Slayer', 'manga volume'],
  ['draft-pillow-character', 'Anime Character Pillow Cushion', 'Home & Lifestyle', 15000, 'Jujutsu Kaisen', 'decorative cushion'],
];

function makeDraftMerchProduct([id, name, category, price, franchise, productType]: DraftMerchListing): ProductItem {
  const copyByCategory: Record<string, string> = {
    Apparel: `Bring your ${franchise} fandom into your everyday wardrobe with this ${productType}. It is an easy piece to style for relaxed outings, anime meet-ups and convention days.`,
    Accessories: `Add a little ${franchise} personality to your everyday carry with this ${productType}. A simple way to personalise your keys, bag, outfit or daily essentials.`,
    'Home & Lifestyle': `Give your space a touch of ${franchise} with this ${productType}. A fun addition to a desk, bedroom, study corner or everyday routine.`,
    'Posters & Art': `Bring ${franchise} artwork into your space with this ${productType}. A decorative pick for bedrooms, study areas, gaming rooms and collector displays.`,
    Collectibles: `Make room on your display shelf for this ${franchise} ${productType}. A character-inspired addition for desks, display cabinets and growing anime collections.`,
    Cosplay: `Put the finishing touch on your ${franchise}-inspired cosplay with this ${productType}. A themed accessory for conventions, fan gatherings and character photos.`,
    'Gaming & Desk': `Bring a little ${franchise} energy to your setup with this ${productType}. A practical desk accessory for study sessions, work and gaming.`,
    'Manga & Media': `Spend more time with the world of ${franchise} through this ${productType}. A welcome addition to a fan’s reading or media collection.`,
  };

  const extraNote = id === 'draft-phone-case-anime'
    ? ' Please confirm your phone model and compatibility before ordering.'
    : id === 'draft-airpods-case-anime'
      ? ' Please check your AirPods model for compatibility before ordering.'
      : id === 'draft-cosplay-costume-demon-slayer'
        ? ' Check the final size guide and included costume pieces before ordering.'
        : id === 'draft-cosplay-wig'
          ? ' Check the final product photos for the available colour and styling.'
          : '';

  return {
    id,
    name,
    category,
    price,
    currency: '₦',
    rating: 0,
    images: [],
    description: (copyByCategory[category] ?? `Show your love for ${franchise} with this ${productType}. A fan-inspired addition to your everyday collection.`) + extraNote,
    stock: 0,
    tags: ['Draft', 'Price Estimate', franchise],
    isPublished: false,
  };
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-001',
    name: 'Goku Ultra Instinct Masterpiece Anime Figure',
    category: 'Anime Figure',
    price: 120000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/goku-ultra-instinct-statue.jpg',
      '/merch/ultra-instinct-2.jpg',
      '/merch/ultra-instinct-3.jpg'
    ],
    description: "Bring a standout piece of Dragon Ball artwork to your collection. This Ultra Instinct Goku statue is designed as a dramatic display centrepiece, with a dynamic pose, hand-painted details, a translucent aura effect and an illuminated pedestal.",
    stock: 8,
    tags: ['Bestseller', 'Limited Edition'],
  },
  {
    id: 'prod-002',
    name: 'Cyberpunk Ronin Cosplay Katana Replica',
    category: 'Cosplay',
    price: 45000,
    currency: '₦',
    rating: 4.8,
    images: [
      '/merch/cyberpunk-katana-1.jpg',
      '/merch/cyberpunk-katana-2.jpg'
    ],
    description: "Complete a cosplay look or add a striking display piece with this cyberpunk-inspired ronin katana replica. Neon-style accent detailing and a custom etched scabbard give it a futuristic finish. Intended as a decorative cosplay accessory.",
    stock: 15,
    tags: ['Cosplay', 'New Arrival'],
  },
  {
    id: 'prod-003',
    name: 'Shibuya Fest 3.0 Official Oversized Hoodie',
    category: 'Apparel',
    price: 10000,
    currency: '₦',
    rating: 4.7,
    images: [
      '/merch/shibuya-fest-hoodie-1.jpg',
      '/merch/shibuya-fest-hoodie-2.jpg',
      '/merch/shibuya-fest-hoodie-3.jpg',
    ],
    description: "Rep Shibuya Fest beyond the event with this official oversized hoodie. The heavyweight 400gsm cotton fleece, bold back artwork and embroidered anime-inspired sleeve patches make it an easy statement layer for everyday wear.",
    stock: 45,
    tags: ['Official Merch', 'Hot Item'],
  },
  {
    id: 'prod-004',
    name: 'Demon Slayer Hashira Collection Hardcover Artbook',
    category: 'Media',
    price: 15000,
    currency: '₦',
    rating: 5.0,
    images: [
      '/merch/hashira-artbook-1.jpg',
      '/merch/hashira-artbook-2.jpg'
    ],
    description: "Explore the world of Demon Slayer through a hardcover collection of Hashira artwork. Packed with full-colour character illustrations, production notes and concept sketches, this artbook is a great addition to a fan’s bookshelf or creative reference collection.",
    stock: 22,
    tags: ['Artbook', 'Import'],
  },
  {
    id: 'prod-005',
    name: 'Akastuki Hoodie',
    category: 'Apparel',
    price: 10000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/akatsuki-hoodie.jpg',
    ],
    description: "Show your allegiance to the Akatsuki with this anime-inspired hoodie. It is an easy casual layer for anime events, meet-ups or everyday outfits, and a simple way to bring your favourite Naruto Shippuden organisation into your wardrobe.",
    stock: 50,
    tags: ['Anime', 'New Arrival'],
  },
  {
    id: 'prod-006',
    name: 'Gojo Statue',
    category: 'Anime Figure',
    price: 1000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/gojo.jpg',
    ],
    description: "Add Satoru Gojo to your display shelf with this character statue. Its collectible format makes it a fun addition to a desk, bookshelf or anime figure collection.",
    stock: 50,
    tags: ['Anime', 'Statue'],
  },
  {
    id: 'prod-007',
    name: 'Pokemon Keychain Set',
    category: 'Accessories',
    price: 5000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/poke-keychain.jpg',
    ],
    description: "Keep a little Pokémon with you wherever you go. This keychain set is a handy accessory for keys, bags and backpacks, and makes a playful gift for a Pokémon fan.",
    stock: 50,
    tags: ['Anime', 'Keychain'],
  },
  {
    id: 'prod-008',
    name: 'Kamado Tanjiro Demon Slayer Hoodie',
    category: 'Apparel',
    price: 25000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/demon-slayer-hoodie.jpg',
    ],
    description: "Bring the world of Demon Slayer into your everyday style with this Kamado Tanjiro hoodie. It is a casual anime-inspired layer for convention days, meet-ups and relaxed outings.",
    stock: 50,
    tags: ['Anime', 'Hoodie'],
  },
  {
    id: 'prod-009',
    name: 'Demon Slayer Hashira Keychain Set',
    category: 'Accessories',
    price: 5000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/hashira-keychain-1.jpg',
      '/merch/hashira-keychain-2.jpg',
      '/merch/hashira-keychain-3.jpg',
    ],
    description: "Take your favourite Hashira along on your daily routine with this Demon Slayer keychain set. Clip the pieces to your keys, bag or backpack for an easy anime-inspired finishing touch.",
    stock: 50,
    tags: ['Anime', 'Keychain'],
  },
  {
    id: 'prod-010',
    name: 'Monkey D Luffy Straw Hat',
    category: 'Cosplay',
    price: 5000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/straw-hat.jpg',
    ],
    description: "Set sail in Straw Hat style with this Monkey D. Luffy-inspired hat. It is a fun cosplay accessory for conventions, themed photos and One Piece fan gatherings.",
    stock: 50,
    tags: ['Anime', 'Cosplay'],
  },
  {
    id: 'prod-011',
    name: 'Tokyo Revengers Hoodies',
    category: 'Apparel',
    price: 10000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/tokyo-revengers-1.jpg',
      '/merch/tokyo-revengers-2.jpg',
      '/merch/tokyo-revengers-3.jpg',
    ],
    description: "Give your casual wardrobe a Tokyo Revengers update with this anime hoodie. An easy everyday layer for fans who want to wear their fandom beyond the screen.",
    stock: 50,
    tags: ['Anime', 'Hoodie'],
  },
  {
    id: 'prod-012',
    name: 'Zoro Hoodie',
    category: 'Apparel',
    price: 10000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/zoro-1.jpg',
      '/merch/zoro-2.jpg',
      '/merch/zoro-3.jpg',
    ],
    description: "Show your appreciation for the swordsman of the Straw Hat crew with this Zoro hoodie. Pair it with your favourite casual basics for an easy anime-inspired look.",
    stock: 50,
    tags: ['Anime', 'Hoodie'],
  },
  {
    id: 'prod-013',
    name: 'Monkey D Luffy Hoodie',
    category: 'Apparel',
    price: 5000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/luffy-1.jpg',
      '/merch/luffy-2.jpg',
      '/merch/luffy-3.jpg',
    ],
    description: "Bring a little One Piece energy to your everyday outfit with this Monkey D. Luffy hoodie. A casual wardrobe pick for fans, anime gatherings and laid-back weekends.",
    stock: 50,
    tags: ['Anime', 'Hoodie'],
  },
  {
    id: 'prod-014',
    name: 'Naruto Action Figure',
    category: 'Anime Figure',
    price: 15000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/naruto-figure-1.jpg',
      '/merch/naruto-figure-2.jpg',
      '/merch/naruto-figure-3.jpg',
    ],
    description: "Add the Seventh Hokage’s journey to your collection with this Naruto action figure. Display it on a desk, shelf or alongside the rest of your favourite anime characters.",
    stock: 50,
    tags: ['Anime', 'Action Figure'],
  },
  {
    id: 'prod-015',
    name: 'Naruto Konoha Rings',
    category: 'Accessories',
    price: 5000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/naruto-ring-1.jpg',
      '/merch/naruto-ring-2.jpg',
      '/merch/naruto-ring-3.jpg',
    ],
    description: "Finish your look with these Naruto Konoha-inspired rings. They are a subtle way to show your fandom and make a neat addition to an anime accessory collection.",
    stock: 50,
    tags: ['Anime', 'Accessories'],
  },
  {
    id: 'prod-016',
    name: 'Shibuya Fest Sweatpants',
    category: 'Apparel',
    price: 10000,
    currency: '₦',
    rating: 4.9,
    images: [
      '/merch/shibuya-fest-sweats-1.jpg',
      '/merch/shibuya-fest-sweats-2.jpg',
      '/merch/shibuya-fest-sweats-3.jpg',
    ],
    description: "Keep your Shibuya Fest look comfortable with these official sweatpants. They pair easily with casual tops and the matching event hoodie, bringing the festival style into everyday wear.",
    stock: 50,
    tags: ['Official Merch', 'Hot Item'],
  },
  ...DRAFT_MERCH_LISTINGS.map(makeDraftMerchProduct),
];

// ==========================================
// COMMUNITIES DATA
// ==========================================

export const COMMUNITIES: CommunityItem[] = [
  {
    id: 'shibuya-guild',
    name: 'Shibuya Guild',
    avatar: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=400',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200',
    verified: true,
    memberCount: 2400000,
    tags: ['Anime', 'Cosplay', 'ShibuyaFest'],
    description:
      'Official hub for Shibuya Fest attendees, cosplayers, and Japanese pop-culture enthusiasts across Nigeria.',
  },
  {
    id: 'coden-esports',
    name: 'CODEN Esports Central',
    avatar: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400',
    banner: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200',
    verified: true,
    memberCount: 18500,
    tags: ['Gaming', 'Esports', 'CODEN'],
    description:
      'The inter-university esports community connecting Call of Duty contenders and competitive squads in Enugu.',
  },
  {
    id: 'otaku-creators',
    name: 'Otaku Creators & Artists',
    avatar: 'https://i.pravatar.cc/150?u=12',
    banner: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200',
    verified: false,
    memberCount: 9200,
    tags: ['Art', 'Manga', 'Illustration'],
    description:
      'Dedicated space for digital artists, manga creators, and animators to showcase work and collaborate.',
  },
];

// ==========================================
// FORUM DISCUSSIONS & POSTS DATA
// ==========================================

export const FORUM_POSTS: ForumPostItem[] = [
  {
    id: 'post-001',
    title: 'Shibuya Fest 3.0 Cosplay Runway Rules & Prize Pool Breakdown',
    body: 'Greetings Guild members! Here is the official rulebook and prize breakdown for the Cosplay Runway. Cash prizes will be awarded for Solo Master, Best Squad, and Fan Favorite!',
    category: 'Announcements',
    createdAt: '2 hours ago',
    replies: 42,
    likes: 128,
    author: {
      name: 'Admin_Kuro',
      avatar: 'https://i.pravatar.cc/150?u=1',
      verified: true,
    },
  },
  {
    id: 'post-002',
    title: 'CODEN Inter-University Esports Qualifier Seedings Announced',
    body: 'Qualifiers for UNN, ESUT, GOUNI, CCU, Caritas, and IMT have been finalized. Check out your campus seedings and join the weekend practice lobbies!',
    category: 'Discussions',
    createdAt: '5 hours ago',
    replies: 19,
    likes: 74,
    author: {
      name: 'Captain_Gamer',
      avatar: 'https://i.pravatar.cc/150?u=2',
      verified: false,
    },
  },
  {
    id: 'post-003',
    title: 'Which anime collectible figure are you grabbing first from the store?',
    body: 'The official catalog drop is live! Are you going for the Ultra Instinct Goku statue or holding out for the official Shibuya Fest hoodie?',
    category: 'General',
    createdAt: '1 day ago',
    replies: 31,
    likes: 95,
    author: {
      name: 'OtakuQueen',
      avatar: 'https://i.pravatar.cc/150?u=3',
      verified: false,
    },
  },
];

// ==========================================
// USER PROFILE & ACCOUNT DATA
// ==========================================

export const MOCK_USER: UserProfile = {
  id: 'usr_01',
  name: 'Guild Member',
  email: 'user@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400',
  role: 'V.I.P Attendee',
  joinedDate: 'March 2026',
  phone: '+234 800 000 0000',
  location: 'Enugu, Nigeria',
};

export const USER_PROFILE = MOCK_USER;

// ==========================================
// ORDERS DATA
// ==========================================

export const MOCK_ORDERS: OrderItem[] = [
  {
    id: 'ORD-2026-001',
    eventName: 'Shibuya Fest 3.0',
    date: 'Dec 15, 2026',
    tierName: 'Dual Wielder Duo Pass',
    quantity: 1,
    totalPrice: 5500,
    status: 'Completed',
  },
  {
    id: 'ORD-2027-002',
    eventName: 'CODEN (Call of Duty Enugu)',
    date: 'Aug 20, 2027',
    tierName: 'Task Force Squad Pass',
    quantity: 1,
    totalPrice: 12500,
    status: 'Pending',
  },
];

// ==========================================
// USER TICKETS DATA
// ==========================================

export const MOCK_TICKETS: UserTicket[] = [
  {
    id: 'TCK-SHIB-01',
    eventId: 'shibuya-fest-3',
    eventTitle: 'Shibuya Fest 3.0',
    tierName: 'Dual Wielder Duo Pass',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=TCK-SHIB-01',
    eventDate: 'December 2026',
    venue: 'Enugu, Nigeria',
    status: 'Valid',
  },
  {
    id: 'TCK-CODEN-02',
    eventId: 'coden-2027',
    eventTitle: 'CODEN (Call of Duty Enugu)',
    tierName: 'Task Force Squad Pass',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=TCK-CODEN-02',
    eventDate: 'August 2027',
    venue: 'Across Enugu Universities',
    status: 'Valid',
  },
];

export const USER_TICKETS = MOCK_TICKETS;

// ==========================================
// HELPER LOOKUP FUNCTIONS
// ==========================================

export function getEventById(id: string): EventItem | undefined {
  return EVENTS.find((event) => event.id === id);
}

export function getTicketTiersForEvent(eventId: string): TicketTierItem[] {
  if (eventId === 'coden-2027') {
    return CODEN_TICKET_TIERS;
  }
  return ANIME_TICKET_TIERS;
}

export function getTicketTierById(id: string): TicketTierItem | undefined {
  return (
    ANIME_TICKET_TIERS.find((tier) => tier.id === id) ||
    CODEN_TICKET_TIERS.find((tier) => tier.id === id)
  );
}

export function getProductById(id: string): ProductItem | undefined {
  return PRODUCTS.find((prod) => prod.id === id);
}

export function getCommunityById(id: string): CommunityItem | undefined {
  return COMMUNITIES.find((comm) => comm.id === id);
}

export function getEventsByCategory(category: string): EventItem[] {
  if (!category || category.toLowerCase() === 'all') {
    return EVENTS;
  }
  return EVENTS.filter(
    (e) => e.category.toLowerCase() === category.toLowerCase()
  );
}

export function getFeaturedEvents(): EventItem[] {
  return EVENTS.filter((e) => e.featured);
}

export function getUserOrders(userId?: string): OrderItem[] {
  return MOCK_ORDERS;
}

export function getUserTickets(userId?: string): UserTicket[] {
  return MOCK_TICKETS;
}

