-- Publish the 2026 inventory with clearly labelled category artwork until
-- product-specific photography has been added. Existing real product images
-- are preserved when this migration is applied to an already-imported catalog.
INSERT INTO "Product" (
  "id", "name", "category", "price", "currency", "images",
  "description", "stock", "tags", "isPublished", "createdAt", "updatedAt"
)
VALUES
('inventory-dragon-eye-ring-yellow', 'Dragon Eye Ring (Yellow)', 'Accessories', 3500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Dragon Eye Ring in Yellow.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-dragon-eye-ring-red', 'Dragon Eye Ring (Red)', 'Accessories', 3500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Dragon Eye Ring in Red.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-dragon-eye-ring-green', 'Dragon Eye Ring (Green)', 'Accessories', 3500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Dragon Eye Ring in Green.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-dragon-eye-ring-purple', 'Dragon Eye Ring (Purple)', 'Accessories', 3500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Dragon Eye Ring in Purple.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-one-piece-ring-gold', 'One Piece Ring (Gold)', 'Accessories', 7750, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'One Piece ring in Gold.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-one-piece-ring-black', 'One Piece Ring (Black)', 'Accessories', 7750, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'One Piece ring in Black.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-one-piece-ring-silver', 'One Piece Ring (Silver)', 'Accessories', 7750, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'One Piece ring in Silver.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-aot-bracelet', 'AOT Bracelet', 'Accessories', 7500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Attack on Titan bracelet.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-aot-necklace', 'AOT Necklace', 'Accessories', 8500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Attack on Titan necklace.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-tanjiro-earring', 'Tanjiro Earring', 'Accessories', 7500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Tanjiro-inspired earrings.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-bleach-ring', 'Bleach Ring', 'Accessories', 5000, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Bleach ring.', 6, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-jjk-keychain-nobara', 'JJK Keychain (Nobara)', 'Accessories', 7750, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Jujutsu Kaisen Nobara keychain.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-jjk-keychain-gojo', 'JJK Keychain (Gojo)', 'Accessories', 7750, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Jujutsu Kaisen Gojo keychain.', 1, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-phone-case', 'Phone Case', 'Accessories', 4500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Anime phone case; model/compatibility must be confirmed before publication.', 10, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-bleach-bracelet', 'Bleach Bracelet', 'Accessories', 7500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Bleach bracelet.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-naruto-headband', 'Naruto Headband', 'Cosplay', 7750, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Naruto forehead protector/headband.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-akatsuki-cloak', 'Akatsuki Cloak', 'Cosplay', 32500, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Akatsuki cloak.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-posters', 'Posters', 'Posters & Art', 5500, '₦', ARRAY['/merch/placeholders/posters-art.svg']::TEXT[], 'Assorted anime posters.', 66, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-stickers-set-a', 'Stickers (Set A)', 'Accessories', 2000, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime stickers, Set A.', 90, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-obito-mask', 'Obito Mask', 'Cosplay', 15800, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Obito mask.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-anbu-mask', 'Anbu Mask', 'Cosplay', 16950, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'ANBU mask.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-jjk-pen-pack', 'JJK Pen Pack (Pack of 6)', 'Stationery', 5000, '₦', ARRAY['/merch/placeholders/stationery.svg']::TEXT[], 'Six-piece Jujutsu Kaisen pen pack.', 10, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-haikyuu-figurine', 'Haikyuu Figurine', 'Collectibles', 7500, '₦', ARRAY['/merch/placeholders/collectibles.svg']::TEXT[], 'Haikyuu figurine.', 4, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-jojo-figurine', 'Jojo Figurine', 'Collectibles', 16000, '₦', ARRAY['/merch/placeholders/collectibles.svg']::TEXT[], 'JoJo figurine.', 1, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-geto-figurine', 'Geto Figurine', 'Collectibles', 16000, '₦', ARRAY['/merch/placeholders/collectibles.svg']::TEXT[], 'Suguru Geto figurine.', 1, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-my-hero-academia-figurine', 'My Hero Academia Figurine', 'Collectibles', 25500, '₦', ARRAY['/merch/placeholders/collectibles.svg']::TEXT[], 'My Hero Academia figurine.', 1, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-illumi-figurine', 'Illumi Figurine', 'Collectibles', 22000, '₦', ARRAY['/merch/placeholders/collectibles.svg']::TEXT[], 'Illumi Zoldyck figurine.', 1, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-necklaces', 'Necklaces', 'Accessories', 5500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime necklaces.', 10, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-bracelets', 'Bracelets', 'Accessories', 5500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime bracelets.', 14, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-stickers-set-b', 'Stickers (Set B)', 'Accessories', 5500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime stickers, Set B.', 10, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-wallets', 'Wallets', 'Accessories', 8500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime wallets.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-kunai', 'Kunai', 'Cosplay', 5500, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Kunai cosplay prop.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-headbands', 'Headbands', 'Cosplay', 4000, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Assorted anime headbands.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-ties', 'Ties', 'Apparel', 9000, '₦', ARRAY['/merch/placeholders/apparel.svg']::TEXT[], 'Anime-themed ties.', 4, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-airpod-cases', 'Airpod Cases', 'Accessories', 5500, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Anime AirPods cases.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-figurine-keychain', 'Figurine Keychain', 'Accessories', 7000, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Figurine keychain.', 4, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-normal-keychain', 'Normal Keychain', 'Accessories', 4000, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Standard anime keychain.', 5, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-facecaps', 'Facecaps', 'Apparel', 8500, '₦', ARRAY['/merch/placeholders/apparel.svg']::TEXT[], 'Anime face cap.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-embroidery-trucker', 'Embroidery Trucker', 'Apparel', 9000, '₦', ARRAY['/merch/placeholders/apparel.svg']::TEXT[], 'Embroidered trucker cap.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-rings-assorted', 'Rings (Assorted)', 'Accessories', 3000, '₦', ARRAY['/merch/placeholders/accessories.svg']::TEXT[], 'Assorted anime rings.', 32, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-mask', 'Mask', 'Cosplay', 19000, '₦', ARRAY['/merch/placeholders/cosplay.svg']::TEXT[], 'Anime mask; design/character to be confirmed before publication.', 3, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-demon-slayer-haori', 'Demon Slayer Haori', 'Apparel', 17000, '₦', ARRAY['/merch/placeholders/apparel.svg']::TEXT[], 'Demon Slayer haori.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW()),
('inventory-jerseys', 'Jerseys', 'Apparel', 25000, '₦', ARRAY['/merch/placeholders/apparel.svg']::TEXT[], 'Anime jersey.', 2, ARRAY['2026 Inventory', 'Category Placeholder']::TEXT[], TRUE, NOW(), NOW())
ON CONFLICT ("id") DO UPDATE SET
  "name" = EXCLUDED."name",
  "category" = EXCLUDED."category",
  "price" = EXCLUDED."price",
  "currency" = EXCLUDED."currency",
  "images" = CASE
    WHEN cardinality("Product"."images") = 0
      OR "Product"."images"[1] LIKE '/merch/placeholders/%'
    THEN EXCLUDED."images"
    ELSE "Product"."images"
  END,
  "description" = EXCLUDED."description",
  "stock" = EXCLUDED."stock",
  "tags" = CASE
    WHEN cardinality("Product"."images") = 0
      OR "Product"."images"[1] LIKE '/merch/placeholders/%'
    THEN EXCLUDED."tags"
    ELSE array_remove("Product"."tags", 'Image Required')
  END,
  "isPublished" = TRUE,
  "updatedAt" = NOW();
