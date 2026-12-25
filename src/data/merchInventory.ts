export type MerchInventoryItem = {
  id: string;
  name: string;
  variant: string;
  category: string;
  quantity: number;
  price: number;
  description: string;
  images?: string[];
};

const ANIWE_IMAGES = {
  dragonEyeRing: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/eea7a559-a272-45f5-ac62-2ddc03309ad5.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/ab96f9a9-431e-43f1-8dbb-b127840b10fa.png',
  ],
  onePieceRing: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/8f8da6cf75a0e5b78b9547b430e2ecfc.jpg',
  ],
  jjkNobaraKeychain: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/3fceb443-accb-436f-a889-70515e089ae6.jpeg',
  ],
  jjkGojoKeychain: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/4eed6a99-8859-4a8f-9f74-cf91d5bb1b11.jpeg',
  ],
  posters: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/9b9906532ef5f022384b7e81b8ea365d.jpg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/a2e96a88-955a-4181-b994-a0071ff9742b.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/df758366-33b5-44f2-9350-62759e442ddc.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/d2a19376-6f6a-4662-8462-d4ad7ed8c585.jpeg',
  ],
  stickersSetA: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/105f09914aebb3bffca523e9528df76f.jpg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/9ff3e790622f29c084d3f6b5f2668522.png',
  ],
  stickersSetB: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/2b7faa807c2ce73b9af32faca4b02ff8.png',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/a3abe7e1e8c6e0bc5d9d1a04c6132753.png',
  ],
  obitoMask: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/85a788b42c7d05e2a7c23016e56ea2d5.png',
  ],
  jjkPenPack: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/30719a25-f1c2-422d-9876-2e0dace19912.jpeg',
  ],
  jojoFigurine: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/f0fe9951-567a-4d43-961a-163e4a19331b.webp',
  ],
  mhaFigurine: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/aebd6475-158d-43dc-9f08-e7c1409c68a0.webp',
  ],
  necklaces: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/d52b042c-7cb2-401c-8115-1313652d33e9.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/d466aaf1-a971-4dea-8eac-c45a604c6166.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/b7541e7c-e818-4b64-80db-a8316b0fc77e.jpg',
  ],
  bracelets: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/eee44bf1-49d0-477f-801a-e5e745c81a59.jpg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/f8a9c51d7038a1c7b630d025b6b95642.jpg',
  ],
  wallets: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/ca40ca0c88232fe9a911753f8d089c6a.png',
  ],
  figurineKeychain: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/c66f776d-2e5a-4267-9f46-01525791f376.jpeg',
  ],
  normalKeychain: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/04c330243371bae3db89cb7c47405cd6.jpg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/8a9cb99d76ef193a1346a901d62fd28a.jpg',
  ],
  ringsAssorted: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/e846821f-8915-4851-a031-b933bd5e028e.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/a09f0e4e-cc65-42a2-8fed-55c897b85847.jpeg',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/d14bf1d5ce9e3c48cf8db56e5099eabc.jpg',
  ],
  mask: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/bf436ea704a258a3b5450b576c755e4f.png',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/9a3048c24cc20b1d829a0cbbb0be0a8e.png',
  ],
  demonSlayerHaori: [
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/3223ff084e0049969943053f8900e02d.png',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/26979629d7b75925eab7240b0aec1506.png',
    'https://upvskwuzzeqirkwwhkww.supabase.co/storage/v1/object/public/product-images/legacy/a495f7a45272b95f0f0d60e704dde026.png',
  ],
};

export const MERCH_INVENTORY_2026: MerchInventoryItem[] = [
  { id: 'inventory-dragon-eye-ring-yellow', name: "Dragon Eye Ring", variant: "Yellow", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Yellow.", images: ANIWE_IMAGES.dragonEyeRing },
  { id: 'inventory-dragon-eye-ring-red', name: "Dragon Eye Ring", variant: "Red", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Red.", images: ANIWE_IMAGES.dragonEyeRing },
  { id: 'inventory-dragon-eye-ring-green', name: "Dragon Eye Ring", variant: "Green", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Green.", images: ANIWE_IMAGES.dragonEyeRing },
  { id: 'inventory-dragon-eye-ring-purple', name: "Dragon Eye Ring", variant: "Purple", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Purple.", images: ANIWE_IMAGES.dragonEyeRing },
  { id: 'inventory-one-piece-ring-gold', name: "One Piece Ring", variant: "Gold", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Gold.", images: ANIWE_IMAGES.onePieceRing },
  { id: 'inventory-one-piece-ring-black', name: "One Piece Ring", variant: "Black", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Black.", images: ANIWE_IMAGES.onePieceRing },
  { id: 'inventory-one-piece-ring-silver', name: "One Piece Ring", variant: "Silver", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Silver.", images: ANIWE_IMAGES.onePieceRing },
  { id: 'inventory-aot-bracelet', name: "AOT Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Attack on Titan bracelet." },
  { id: 'inventory-aot-necklace', name: "AOT Necklace", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Attack on Titan necklace." },
  { id: 'inventory-tanjiro-earring', name: "Tanjiro Earring", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Tanjiro-inspired earrings." },
  { id: 'inventory-bleach-ring', name: "Bleach Ring", variant: "", category: "Accessories", quantity: 6, price: 5000, description: "Bleach ring." },
  { id: 'inventory-jjk-keychain-nobara', name: "JJK Keychain", variant: "Nobara", category: "Accessories", quantity: 3, price: 7750, description: "Jujutsu Kaisen Nobara keychain.", images: ANIWE_IMAGES.jjkNobaraKeychain },
  { id: 'inventory-jjk-keychain-gojo', name: "JJK Keychain", variant: "Gojo", category: "Accessories", quantity: 1, price: 7750, description: "Jujutsu Kaisen Gojo keychain.", images: ANIWE_IMAGES.jjkGojoKeychain },
  { id: 'inventory-phone-case', name: "Phone Case", variant: "", category: "Accessories", quantity: 10, price: 4500, description: "Anime phone case; model/compatibility must be confirmed before publication." },
  { id: 'inventory-bleach-bracelet', name: "Bleach Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Bleach bracelet." },
  { id: 'inventory-naruto-headband', name: "Naruto Headband", variant: "", category: "Cosplay", quantity: 2, price: 7750, description: "Naruto forehead protector/headband." },
  { id: 'inventory-akatsuki-cloak', name: "Akatsuki Cloak", variant: "", category: "Cosplay", quantity: 3, price: 32500, description: "Akatsuki cloak." },
  { id: 'inventory-posters', name: "Posters", variant: "", category: "Posters & Art", quantity: 66, price: 5500, description: "Assorted anime posters.", images: ANIWE_IMAGES.posters },
  { id: 'inventory-stickers-set-a', name: "Stickers", variant: "Set A", category: "Accessories", quantity: 90, price: 2000, description: "Assorted anime stickers, Set A.", images: ANIWE_IMAGES.stickersSetA },
  { id: 'inventory-obito-mask', name: "Obito Mask", variant: "", category: "Cosplay", quantity: 2, price: 15800, description: "Obito mask.", images: ANIWE_IMAGES.obitoMask },
  { id: 'inventory-anbu-mask', name: "Anbu Mask", variant: "", category: "Cosplay", quantity: 2, price: 16950, description: "ANBU mask." },
  { id: 'inventory-jjk-pen-pack', name: "JJK Pen Pack", variant: "Pack of 6", category: "Stationery", quantity: 10, price: 5000, description: "Six-piece Jujutsu Kaisen pen pack.", images: ANIWE_IMAGES.jjkPenPack },
  { id: 'inventory-haikyuu-figurine', name: "Haikyuu Figurine", variant: "", category: "Collectibles", quantity: 4, price: 7500, description: "Haikyuu figurine." },
  { id: 'inventory-jojo-figurine', name: "Jojo Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "JoJo figurine.", images: ANIWE_IMAGES.jojoFigurine },
  { id: 'inventory-geto-figurine', name: "Geto Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "Suguru Geto figurine." },
  { id: 'inventory-my-hero-academia-figurine', name: "My Hero Academia Figurine", variant: "", category: "Collectibles", quantity: 1, price: 25500, description: "My Hero Academia figurine.", images: ANIWE_IMAGES.mhaFigurine },
  { id: 'inventory-illumi-figurine', name: "Illumi Figurine", variant: "", category: "Collectibles", quantity: 1, price: 22000, description: "Illumi Zoldyck figurine." },
  { id: 'inventory-necklaces', name: "Necklaces", variant: "", category: "Accessories", quantity: 10, price: 5500, description: "Assorted anime necklaces.", images: ANIWE_IMAGES.necklaces },
  { id: 'inventory-bracelets', name: "Bracelets", variant: "", category: "Accessories", quantity: 14, price: 5500, description: "Assorted anime bracelets.", images: ANIWE_IMAGES.bracelets },
  { id: 'inventory-stickers-set-b', name: "Stickers", variant: "Set B", category: "Accessories", quantity: 10, price: 5500, description: "Assorted anime stickers, Set B.", images: ANIWE_IMAGES.stickersSetB },
  { id: 'inventory-wallets', name: "Wallets", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Assorted anime wallets.", images: ANIWE_IMAGES.wallets },
  { id: 'inventory-kunai', name: "Kunai", variant: "", category: "Cosplay", quantity: 3, price: 5500, description: "Kunai cosplay prop." },
  { id: 'inventory-headbands', name: "Headbands", variant: "", category: "Cosplay", quantity: 5, price: 4000, description: "Assorted anime headbands." },
  { id: 'inventory-ties', name: "Ties", variant: "", category: "Apparel", quantity: 4, price: 9000, description: "Anime-themed ties." },
  { id: 'inventory-airpod-cases', name: "Airpod Cases", variant: "", category: "Accessories", quantity: 3, price: 5500, description: "Anime AirPods cases." },
  { id: 'inventory-figurine-keychain', name: "Figurine Keychain", variant: "", category: "Accessories", quantity: 4, price: 7000, description: "Figurine keychain.", images: ANIWE_IMAGES.figurineKeychain },
  { id: 'inventory-normal-keychain', name: "Normal Keychain", variant: "", category: "Accessories", quantity: 5, price: 4000, description: "Standard anime keychain.", images: ANIWE_IMAGES.normalKeychain },
  { id: 'inventory-facecaps', name: "Facecaps", variant: "", category: "Apparel", quantity: 3, price: 8500, description: "Anime face cap." },
  { id: 'inventory-embroidery-trucker', name: "Embroidery Trucker", variant: "", category: "Apparel", quantity: 3, price: 9000, description: "Embroidered trucker cap." },
  { id: 'inventory-rings-assorted', name: "Rings (Assorted)", variant: "", category: "Accessories", quantity: 32, price: 3000, description: "Assorted anime rings.", images: ANIWE_IMAGES.ringsAssorted },
  { id: 'inventory-mask', name: "Mask", variant: "", category: "Cosplay", quantity: 3, price: 19000, description: "Anime mask; design/character to be confirmed before publication.", images: ANIWE_IMAGES.mask },
  { id: 'inventory-demon-slayer-haori', name: "Demon Slayer Haori", variant: "", category: "Apparel", quantity: 2, price: 17000, description: "Demon Slayer haori.", images: ANIWE_IMAGES.demonSlayerHaori },
  { id: 'inventory-jerseys', name: "Jerseys", variant: "", category: "Apparel", quantity: 2, price: 25000, description: "Anime jersey." },
];
