export type MerchInventoryItem = {
  id: string;
  name: string;
  variant: string;
  category: string;
  quantity: number;
  price: number;
  description: string;
};

export const MERCH_INVENTORY_2026: MerchInventoryItem[] = [
  { id: 'inventory-dragon-eye-ring-yellow', name: "Dragon Eye Ring", variant: "Yellow", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Yellow." },
  { id: 'inventory-dragon-eye-ring-red', name: "Dragon Eye Ring", variant: "Red", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Red." },
  { id: 'inventory-dragon-eye-ring-green', name: "Dragon Eye Ring", variant: "Green", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Green." },
  { id: 'inventory-dragon-eye-ring-purple', name: "Dragon Eye Ring", variant: "Purple", category: "Accessories", quantity: 2, price: 3500, description: "Dragon Eye Ring in Purple." },
  { id: 'inventory-one-piece-ring-gold', name: "One Piece Ring", variant: "Gold", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Gold." },
  { id: 'inventory-one-piece-ring-black', name: "One Piece Ring", variant: "Black", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Black." },
  { id: 'inventory-one-piece-ring-silver', name: "One Piece Ring", variant: "Silver", category: "Accessories", quantity: 2, price: 7750, description: "One Piece ring in Silver." },
  { id: 'inventory-aot-bracelet', name: "AOT Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Attack on Titan bracelet." },
  { id: 'inventory-aot-necklace', name: "AOT Necklace", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Attack on Titan necklace." },
  { id: 'inventory-tanjiro-earring', name: "Tanjiro Earring", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Tanjiro-inspired earrings." },
  { id: 'inventory-bleach-ring', name: "Bleach Ring", variant: "", category: "Accessories", quantity: 6, price: 5000, description: "Bleach ring." },
  { id: 'inventory-jjk-keychain-nobara', name: "JJK Keychain", variant: "Nobara", category: "Accessories", quantity: 3, price: 7750, description: "Jujutsu Kaisen Nobara keychain." },
  { id: 'inventory-jjk-keychain-gojo', name: "JJK Keychain", variant: "Gojo", category: "Accessories", quantity: 1, price: 7750, description: "Jujutsu Kaisen Gojo keychain." },
  { id: 'inventory-phone-case', name: "Phone Case", variant: "", category: "Accessories", quantity: 10, price: 4500, description: "Anime phone case; model/compatibility must be confirmed before publication." },
  { id: 'inventory-bleach-bracelet', name: "Bleach Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Bleach bracelet." },
  { id: 'inventory-naruto-headband', name: "Naruto Headband", variant: "", category: "Cosplay", quantity: 2, price: 7750, description: "Naruto forehead protector/headband." },
  { id: 'inventory-akatsuki-cloak', name: "Akatsuki Cloak", variant: "", category: "Cosplay", quantity: 3, price: 32500, description: "Akatsuki cloak." },
  { id: 'inventory-posters', name: "Posters", variant: "", category: "Posters & Art", quantity: 66, price: 5500, description: "Assorted anime posters." },
  { id: 'inventory-stickers-set-a', name: "Stickers", variant: "Set A", category: "Accessories", quantity: 90, price: 2000, description: "Assorted anime stickers, Set A." },
  { id: 'inventory-obito-mask', name: "Obito Mask", variant: "", category: "Cosplay", quantity: 2, price: 15800, description: "Obito mask." },
  { id: 'inventory-anbu-mask', name: "Anbu Mask", variant: "", category: "Cosplay", quantity: 2, price: 16950, description: "ANBU mask." },
  { id: 'inventory-jjk-pen-pack', name: "JJK Pen Pack", variant: "Pack of 6", category: "Stationery", quantity: 10, price: 5000, description: "Six-piece Jujutsu Kaisen pen pack." },
  { id: 'inventory-haikyuu-figurine', name: "Haikyuu Figurine", variant: "", category: "Collectibles", quantity: 4, price: 7500, description: "Haikyuu figurine." },
  { id: 'inventory-jojo-figurine', name: "Jojo Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "JoJo figurine." },
  { id: 'inventory-geto-figurine', name: "Geto Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "Suguru Geto figurine." },
  { id: 'inventory-my-hero-academia-figurine', name: "My Hero Academia Figurine", variant: "", category: "Collectibles", quantity: 1, price: 25500, description: "My Hero Academia figurine." },
  { id: 'inventory-illumi-figurine', name: "Illumi Figurine", variant: "", category: "Collectibles", quantity: 1, price: 22000, description: "Illumi Zoldyck figurine." },
  { id: 'inventory-necklaces', name: "Necklaces", variant: "", category: "Accessories", quantity: 10, price: 5500, description: "Assorted anime necklaces." },
  { id: 'inventory-bracelets', name: "Bracelets", variant: "", category: "Accessories", quantity: 14, price: 5500, description: "Assorted anime bracelets." },
  { id: 'inventory-stickers-set-b', name: "Stickers", variant: "Set B", category: "Accessories", quantity: 10, price: 5500, description: "Assorted anime stickers, Set B." },
  { id: 'inventory-wallets', name: "Wallets", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Assorted anime wallets." },
  { id: 'inventory-kunai', name: "Kunai", variant: "", category: "Cosplay", quantity: 3, price: 5500, description: "Kunai cosplay prop." },
  { id: 'inventory-headbands', name: "Headbands", variant: "", category: "Cosplay", quantity: 5, price: 4000, description: "Assorted anime headbands." },
  { id: 'inventory-ties', name: "Ties", variant: "", category: "Apparel", quantity: 4, price: 9000, description: "Anime-themed ties." },
  { id: 'inventory-airpod-cases', name: "Airpod Cases", variant: "", category: "Accessories", quantity: 3, price: 5500, description: "Anime AirPods cases." },
  { id: 'inventory-figurine-keychain', name: "Figurine Keychain", variant: "", category: "Accessories", quantity: 4, price: 7000, description: "Figurine keychain." },
  { id: 'inventory-normal-keychain', name: "Normal Keychain", variant: "", category: "Accessories", quantity: 5, price: 4000, description: "Standard anime keychain." },
  { id: 'inventory-facecaps', name: "Facecaps", variant: "", category: "Apparel", quantity: 3, price: 8500, description: "Anime face cap." },
  { id: 'inventory-embroidery-trucker', name: "Embroidery Trucker", variant: "", category: "Apparel", quantity: 3, price: 9000, description: "Embroidered trucker cap." },
  { id: 'inventory-rings-assorted', name: "Rings (Assorted)", variant: "", category: "Accessories", quantity: 32, price: 3000, description: "Assorted anime rings." },
  { id: 'inventory-mask', name: "Mask", variant: "", category: "Cosplay", quantity: 3, price: 19000, description: "Anime mask; design/character to be confirmed before publication." },
  { id: 'inventory-demon-slayer-haori', name: "Demon Slayer Haori", variant: "", category: "Apparel", quantity: 2, price: 17000, description: "Demon Slayer haori." },
  { id: 'inventory-jerseys', name: "Jerseys", variant: "", category: "Apparel", quantity: 2, price: 25000, description: "Anime jersey." },
];
