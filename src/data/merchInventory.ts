export type MerchInventoryItem = {
  id: string;
  name: string;
  variant: string;
  category: string;
  quantity: number;
  price: number;
  description: string;
};

function describeInventoryItem(item: MerchInventoryItem): string {
  const label = item.variant ? `${item.name} (${item.variant})` : item.name;
  const categoryCopy: Record<string, string> = {
    Accessories: `Add a little anime personality to your everyday style with this ${label}. It is an easy finishing touch for fans, and a thoughtful small gift for someone who loves the series.`,
    Cosplay: `Complete a character-inspired look with this ${label}. It is a themed accessory for cosplay outfits, conventions, fan gatherings and photos.`,
    Apparel: `Bring anime-inspired style into your wardrobe with this ${label}. Wear it for casual outings, fan events or whenever you want your favourite series to be part of your look.`,
    'Posters & Art': `Give your space a fresh anime-inspired touch with this ${label}. A decorative choice for bedrooms, study areas, gaming rooms and collection displays.`,
    Collectibles: `Add another character piece to your collection with this ${label}. It is a fun display addition for a desk, shelf or collector’s cabinet.`,
    Stationery: `Make everyday notes a little more enjoyable with this ${label}. A handy stationery pick for school, work, journaling or gifting to a fellow fan.`,
    'Home & Lifestyle': `Bring a touch of anime into your everyday space with this ${label}. A fun addition to a desk, bedroom or fan-inspired setup.`,
  };
  let description = categoryCopy[item.category] ?? `Show your love for anime with this ${label}. A simple fan-inspired addition to your everyday collection.`;

  if (item.id === 'inventory-phone-case') description += ' Please confirm the design and compatible phone model before ordering.';
  if (item.id === 'inventory-airpod-cases') description += ' Please check your AirPods model and case fit before ordering.';
  if (item.id === 'inventory-mask') description += ' Check the available character design before ordering.';
  return description;
}

export const MERCH_INVENTORY_2026: MerchInventoryItem[] = [
  { id: 'inventory-dragon-eye-ring-yellow', name: "Dragon Eye Ring", variant: "Yellow", category: "Accessories", quantity: 2, price: 3500, description: "Add a little anime personality to your everyday style with this Dragon Eye ring in Yellow. Its bright colour makes an easy finishing touch for casual outfits and fan collections." },
  { id: 'inventory-dragon-eye-ring-red', name: "Dragon Eye Ring", variant: "Red", category: "Accessories", quantity: 2, price: 3500, description: "Add a little anime personality to your everyday style with this Dragon Eye ring in Red. Its bold colour makes an easy finishing touch for casual outfits and fan collections." },
  { id: 'inventory-dragon-eye-ring-green', name: "Dragon Eye Ring", variant: "Green", category: "Accessories", quantity: 2, price: 3500, description: "Add a little anime personality to your everyday style with this Dragon Eye ring in Green. Its fresh colour makes an easy finishing touch for casual outfits and fan collections." },
  { id: 'inventory-dragon-eye-ring-purple', name: "Dragon Eye Ring", variant: "Purple", category: "Accessories", quantity: 2, price: 3500, description: "Add a little anime personality to your everyday style with this Dragon Eye ring in Purple. Its rich colour makes an easy finishing touch for casual outfits and fan collections." },
  { id: 'inventory-one-piece-ring-gold', name: "One Piece Ring", variant: "Gold", category: "Accessories", quantity: 2, price: 7750, description: "Show your One Piece fandom with this gold ring. A simple accessory for everyday outfits or an anime-inspired jewellery collection." },
  { id: 'inventory-one-piece-ring-black', name: "One Piece Ring", variant: "Black", category: "Accessories", quantity: 2, price: 7750, description: "Show your One Piece fandom with this black ring. A simple accessory for everyday outfits or an anime-inspired jewellery collection." },
  { id: 'inventory-one-piece-ring-silver', name: "One Piece Ring", variant: "Silver", category: "Accessories", quantity: 2, price: 7750, description: "Show your One Piece fandom with this silver ring. A simple accessory for everyday outfits or an anime-inspired jewellery collection." },
  { id: 'inventory-aot-bracelet', name: "AOT Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Carry your Attack on Titan fandom into your everyday style with this themed bracelet. Wear it on its own or pair it with your favourite accessories." },
  { id: 'inventory-aot-necklace', name: "AOT Necklace", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Add an Attack on Titan-inspired detail to your outfit with this themed necklace. A simple piece for fans who like to keep their favourite series close." },
  { id: 'inventory-tanjiro-earring', name: "Tanjiro Earring", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Complete an anime-inspired outfit with these Tanjiro-themed earrings. A character-inspired accessory for Demon Slayer fans." },
  { id: 'inventory-bleach-ring', name: "Bleach Ring", variant: "", category: "Accessories", quantity: 6, price: 5000, description: "Add a Bleach-inspired detail to your jewellery collection with this ring. An easy accessory for everyday outfits and fan gatherings." },
  { id: 'inventory-jjk-keychain-nobara', name: "JJK Keychain", variant: "Nobara", category: "Accessories", quantity: 3, price: 7750, description: "Keep Nobara close with this Jujutsu Kaisen keychain. Clip it to your keys, backpack or bag for a small everyday fandom detail." },
  { id: 'inventory-jjk-keychain-gojo', name: "JJK Keychain", variant: "Gojo", category: "Accessories", quantity: 1, price: 7750, description: "Take Gojo along wherever you go with this Jujutsu Kaisen keychain. A handy accessory for keys, backpacks and anime collections." },
  { id: 'inventory-phone-case', name: "Phone Case", variant: "", category: "Accessories", quantity: 10, price: 4500, description: "Give your phone an anime-inspired look with this character phone case. Please confirm the design and compatible phone model before ordering." },
  { id: 'inventory-bleach-bracelet', name: "Bleach Bracelet", variant: "", category: "Accessories", quantity: 5, price: 7500, description: "Show your love for Bleach with this themed bracelet. It is an easy finishing touch for casual outfits and anime-inspired accessories." },
  { id: 'inventory-naruto-headband', name: "Naruto Headband", variant: "", category: "Cosplay", quantity: 2, price: 7750, description: "Complete your Leaf Village look with this Naruto forehead protector. A recognisable cosplay accessory for conventions, photos and fan gatherings." },
  { id: 'inventory-akatsuki-cloak', name: "Akatsuki Cloak", variant: "", category: "Cosplay", quantity: 3, price: 32500, description: "Bring the Akatsuki look to your next cosplay with this Naruto-inspired cloak. Layer it over your outfit for conventions, themed shoots and anime events." },
  { id: 'inventory-posters', name: "Posters", variant: "", category: "Posters & Art", quantity: 66, price: 5500, description: "Give your walls a little more personality with an anime poster. A decorative pick for bedrooms, study areas, gaming spaces and collection corners." },
  { id: 'inventory-stickers-set-a', name: "Stickers", variant: "Set A", category: "Accessories", quantity: 90, price: 2000, description: "Personalise your everyday items with this anime sticker set. Great for adding character to notebooks, folders, journals and other smooth surfaces." },
  { id: 'inventory-obito-mask', name: "Obito Mask", variant: "", category: "Cosplay", quantity: 2, price: 15800, description: "Add an Obito-inspired finishing touch to your Naruto cosplay with this character mask. A standout accessory for themed outfits, conventions and photos." },
  { id: 'inventory-anbu-mask', name: "Anbu Mask", variant: "", category: "Cosplay", quantity: 2, price: 16950, description: "Complete an ANBU-inspired look with this Naruto-themed mask. A distinctive cosplay accessory for fan events, costume displays and photoshoots." },
  { id: 'inventory-jjk-pen-pack', name: "JJK Pen Pack", variant: "Pack of 6", category: "Stationery", quantity: 10, price: 5000, description: "Make note-taking more fun with this six-piece Jujutsu Kaisen pen pack. A handy stationery set for school, work, journaling or gifting to a fellow fan." },
  { id: 'inventory-haikyuu-figurine', name: "Haikyuu Figurine", variant: "", category: "Collectibles", quantity: 4, price: 7500, description: "Bring a little Haikyuu!! spirit to your shelf with this character figurine. A fun collectible for a desk, display cabinet or anime collection." },
  { id: 'inventory-jojo-figurine', name: "Jojo Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "Add a JoJo-inspired character piece to your collection with this figurine. A display-friendly collectible for desks and shelves." },
  { id: 'inventory-geto-figurine', name: "Geto Figurine", variant: "", category: "Collectibles", quantity: 1, price: 16000, description: "Give Suguru Geto a place in your collection with this character figurine. A neat display piece for Jujutsu Kaisen fans." },
  { id: 'inventory-my-hero-academia-figurine', name: "My Hero Academia Figurine", variant: "", category: "Collectibles", quantity: 1, price: 25500, description: "Celebrate My Hero Academia with this character figurine. Display it on a desk or shelf alongside the rest of your anime collection." },
  { id: 'inventory-illumi-figurine', name: "Illumi Figurine", variant: "", category: "Collectibles", quantity: 1, price: 22000, description: "Add Illumi Zoldyck to your Hunter × Hunter collection with this character figurine. A display piece for a desk, shelf or collector’s corner." },
  { id: 'inventory-necklaces', name: "Necklaces", variant: "", category: "Accessories", quantity: 10, price: 5500, description: "Find an easy finishing touch for your everyday look with an anime-inspired necklace. A simple accessory for fans and a thoughtful small gift." },
  { id: 'inventory-bracelets', name: "Bracelets", variant: "", category: "Accessories", quantity: 14, price: 5500, description: "Add a little fandom to your wrist with an anime-inspired bracelet. Wear it on its own or combine it with other everyday accessories." },
  { id: 'inventory-stickers-set-b', name: "Stickers", variant: "Set B", category: "Accessories", quantity: 10, price: 5500, description: "Give your personal items a fresh look with this assorted anime sticker set. Ideal for decorating notebooks, folders and other smooth surfaces." },
  { id: 'inventory-wallets', name: "Wallets", variant: "", category: "Accessories", quantity: 5, price: 8500, description: "Keep your everyday essentials together with an anime-inspired wallet. A practical accessory for fans who like a little personality in their daily carry." },
  { id: 'inventory-kunai', name: "Kunai", variant: "", category: "Cosplay", quantity: 3, price: 5500, description: "Complete a Naruto-inspired costume or display with this kunai cosplay prop. A themed accessory for fan events and character photos." },
  { id: 'inventory-headbands', name: "Headbands", variant: "", category: "Cosplay", quantity: 5, price: 4000, description: "Add an anime-inspired headband to your cosplay or accessory collection. A simple finishing touch for themed outfits and fan gatherings." },
  { id: 'inventory-ties', name: "Ties", variant: "", category: "Apparel", quantity: 4, price: 9000, description: "Bring a touch of anime personality to a smart-casual outfit with this themed tie. A fun choice for fans looking to add something different to their wardrobe." },
  { id: 'inventory-airpod-cases', name: "Airpod Cases", variant: "", category: "Accessories", quantity: 3, price: 5500, description: "Give your earbuds a bit of anime character with this themed AirPods case. Please check the case generation and fit before ordering." },
  { id: 'inventory-figurine-keychain', name: "Figurine Keychain", variant: "", category: "Accessories", quantity: 4, price: 7000, description: "Combine a collectible look with an everyday accessory in this figurine keychain. Clip it to your keys or bag to show off your fandom." },
  { id: 'inventory-normal-keychain', name: "Normal Keychain", variant: "", category: "Accessories", quantity: 5, price: 4000, description: "Keep your keys together with this anime-themed keychain. A small, useful accessory and an easy gift for a fellow fan." },
  { id: 'inventory-facecaps', name: "Facecaps", variant: "", category: "Apparel", quantity: 3, price: 8500, description: "Top off your everyday outfit with this anime-inspired face cap. An easy accessory for casual looks, outings and fan events." },
  { id: 'inventory-embroidery-trucker', name: "Embroidery Trucker", variant: "", category: "Apparel", quantity: 3, price: 9000, description: "Add a little detail to your streetwear rotation with this embroidered trucker cap. An easy-to-style accessory for everyday outfits." },
  { id: 'inventory-rings-assorted', name: "Rings (Assorted)", variant: "", category: "Accessories", quantity: 32, price: 3000, description: "Explore a mix of anime-inspired styles with these assorted rings. A simple way to add a little fandom to your accessory collection." },
  { id: 'inventory-mask', name: "Mask", variant: "", category: "Cosplay", quantity: 3, price: 19000, description: "Add a character-inspired mask to your cosplay collection. Check the available design and character details before ordering." },
  { id: 'inventory-demon-slayer-haori', name: "Demon Slayer Haori", variant: "", category: "Apparel", quantity: 2, price: 17000, description: "Layer up with this Demon Slayer-inspired haori. A versatile piece for themed outfits, cosplay styling and fans of the series." },
  { id: 'inventory-jerseys', name: "Jerseys", variant: "", category: "Apparel", quantity: 2, price: 25000, description: "Bring anime-inspired style to your casual wardrobe with this themed jersey. Wear it on its own or layer it over a tee for a sporty look." },
];
