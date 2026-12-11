-- Seed data for DecorNest
-- Run this after creating the tables with schema.sql

-- Insert Categories
INSERT INTO categories (name, slug, description, image) VALUES
('Sofas & Couches', 'sofas-couches', 'Comfortable seating for your living space', '/categories/sofas.jpg'),
('Chairs & Seating', 'chairs-seating', 'Stylish chairs for every room', '/categories/chairs.jpg'),
('Tables', 'tables', 'Dining, coffee, and side tables', '/categories/tables.jpg'),
('Storage & Organization', 'storage-organization', 'Keep your space tidy and organized', '/categories/storage.jpg'),
('Beds & Mattresses', 'beds-mattresses', 'Quality sleep solutions', '/categories/beds.jpg'),
('Lighting', 'lighting', 'Illuminate your home beautifully', '/categories/lighting.jpg'),
('Decor & Accessories', 'decor-accessories', 'Add personality to your space', '/categories/decor.jpg')
ON CONFLICT (slug) DO NOTHING;

-- Insert Spaces
INSERT INTO spaces (name, slug, description, image) VALUES
('Living Room', 'living-room', 'Furniture for your living area', '/spaces/living-room.jpg'),
('Bedroom', 'bedroom', 'Create your perfect bedroom', '/spaces/bedroom.jpg'),
('Dining Room', 'dining-room', 'Elegant dining solutions', '/spaces/dining-room.jpg'),
('Office', 'office', 'Productive workspace furniture', '/spaces/office.jpg'),
('Kitchen', 'kitchen', 'Kitchen furniture and storage', '/spaces/kitchen.jpg'),
('Outdoor', 'outdoor', 'Outdoor living furniture', '/spaces/outdoor.jpg')
ON CONFLICT (slug) DO NOTHING;

-- Insert Sample Products (using subqueries to get category and space IDs)
INSERT INTO products (
    name, slug, description, price, discount_price, 
    category_id, space_id, images, stock_quantity, featured, rating, review_count
) VALUES
(
    'Modern Sectional Sofa',
    'modern-sectional-sofa',
    'Luxurious sectional sofa with plush cushions and contemporary design. Perfect for modern living rooms.',
    1299.99,
    999.99,
    (SELECT id FROM categories WHERE slug = 'sofas-couches' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/modern-sofa.jpeg', '/products/modern-sofa-2.jpeg'],
    15,
    true,
    4.5,
    42
),
(
    'Velvet Accent Chair',
    'velvet-accent-chair',
    'Elegant velvet accent chair with brass legs. Adds a touch of sophistication to any room.',
    449.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'chairs-seating' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/accent-chair.jpeg'],
    25,
    true,
    4.7,
    38
),
(
    'Rustic Coffee Table',
    'rustic-coffee-table',
    'Handcrafted wooden coffee table with industrial metal legs. Perfect centerpiece for your living room.',
    399.99,
    299.99,
    (SELECT id FROM categories WHERE slug = 'tables' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/coffee-table.jpeg'],
    20,
    true,
    4.3,
    56
),
(
    'Platform Bed Frame',
    'platform-bed-frame',
    'Modern platform bed frame with upholstered headboard. Queen size available in multiple colors.',
    699.99,
    599.99,
    (SELECT id FROM categories WHERE slug = 'beds-mattresses' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'bedroom' LIMIT 1),
    ARRAY['/products/bed-frame.jpeg'],
    12,
    true,
    4.6,
    67
),
(
    'Dining Table Set',
    'dining-table-set',
    'Contemporary dining table with 6 chairs. Seats up to 8 people comfortably.',
    1499.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'tables' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'dining-room' LIMIT 1),
    ARRAY['/products/dining-set.jpeg'],
    8,
    true,
    4.8,
    91
),
(
    'Ergonomic Office Chair',
    'ergonomic-office-chair',
    'Premium ergonomic office chair with lumbar support and adjustable features.',
    349.99,
    279.99,
    (SELECT id FROM categories WHERE slug = 'chairs-seating' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'office' LIMIT 1),
    ARRAY['/products/office-chair.jpeg'],
    30,
    true,
    4.4,
    123
),
(
    'Modern Pendant Light',
    'modern-pendant-light',
    'Geometric pendant light fixture. Perfect for kitchens and dining areas.',
    189.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'lighting' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'dining-room' LIMIT 1),
    ARRAY['/products/pendant-light.jpeg'],
    50,
    true,
    4.5,
    34
),
(
    'Bookshelf Unit',
    'bookshelf-unit',
    '5-tier bookshelf with adjustable shelves. Perfect for books, decor, and storage.',
    249.99,
    199.99,
    (SELECT id FROM categories WHERE slug = 'storage-organization' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'office' LIMIT 1),
    ARRAY['/products/bookshelf.jpeg'],
    18,
    true,
    4.2,
    45
),
(
    'Leather Recliner',
    'leather-recliner',
    'Premium leather recliner with ottoman. Ultimate comfort for reading or watching TV.',
    899.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'chairs-seating' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/recliner.jpeg'],
    10,
    false,
    4.7,
    29
),
(
    'Nightstand Set',
    'nightstand-set',
    'Set of 2 matching nightstands with drawers. Perfect for bedroom storage.',
    299.99,
    249.99,
    (SELECT id FROM categories WHERE slug = 'storage-organization' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'bedroom' LIMIT 1),
    ARRAY['/products/nightstand.jpeg'],
    22,
    false,
    4.4,
    37
),
(
    'Console Table',
    'console-table',
    'Sleek console table with storage drawer. Perfect for entryways or behind sofas.',
    349.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'tables' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/console-table.jpeg'],
    15,
    false,
    4.3,
    28
),
(
    'Floor Lamp',
    'floor-lamp',
    'Modern arc floor lamp with adjustable arm. Provides ambient lighting.',
    159.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'lighting' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/floor-lamp.jpeg'],
    35,
    false,
    4.5,
    52
),
(
    'Wall Art Set',
    'wall-art-set',
    'Set of 3 abstract canvas prints. Modern decor for any room.',
    149.99,
    99.99,
    (SELECT id FROM categories WHERE slug = 'decor-accessories' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/wall-art.jpeg'],
    60,
    false,
    4.6,
    78
),
(
    'Standing Desk',
    'standing-desk',
    'Adjustable height standing desk with electric motor. Promotes healthy working.',
    599.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'tables' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'office' LIMIT 1),
    ARRAY['/products/standing-desk.jpeg'],
    12,
    false,
    4.8,
    156
),
(
    'Outdoor Lounge Chair',
    'outdoor-lounge-chair',
    'Weather-resistant lounge chair perfect for patios and poolsides.',
    279.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'chairs-seating' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'outdoor' LIMIT 1),
    ARRAY['/products/outdoor-chair.jpeg'],
    20,
    false,
    4.4,
    31
),
(
    'Bar Stool Set',
    'bar-stool-set',
    'Set of 2 modern bar stools with footrest. Counter height seating.',
    199.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'chairs-seating' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'kitchen' LIMIT 1),
    ARRAY['/products/bar-stool.jpeg'],
    25,
    false,
    4.2,
    44
),
(
    'Dresser',
    'dresser',
    '6-drawer dresser with brass handles. Ample bedroom storage.',
    549.99,
    499.99,
    (SELECT id FROM categories WHERE slug = 'storage-organization' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'bedroom' LIMIT 1),
    ARRAY['/products/dresser.jpeg'],
    14,
    false,
    4.5,
    39
),
(
    'Table Lamp Set',
    'table-lamp-set',
    'Set of 2 matching table lamps. Perfect for nightstands or end tables.',
    89.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'lighting' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'bedroom' LIMIT 1),
    ARRAY['/products/table-lamp.jpeg'],
    45,
    false,
    4.3,
    67
),
(
    'Throw Pillow Set',
    'throw-pillow-set',
    'Set of 4 decorative throw pillows in coordinating colors and patterns.',
    59.99,
    49.99,
    (SELECT id FROM categories WHERE slug = 'decor-accessories' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/pillows.jpeg'],
    100,
    false,
    4.7,
    203
),
(
    'Area Rug',
    'area-rug',
    '8x10 modern area rug with geometric pattern. Adds warmth and style.',
    299.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'decor-accessories' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/area-rug.jpeg'],
    30,
    false,
    4.6,
    88
),
(
    'Patio Dining Set',
    'patio-dining-set',
    'Outdoor dining set with table and 4 chairs. Weather-resistant construction.',
    899.99,
    799.99,
    (SELECT id FROM categories WHERE slug = 'tables' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'outdoor' LIMIT 1),
    ARRAY['/products/patio-set.jpeg'],
    8,
    false,
    4.5,
    23
),
(
    'Media Console',
    'media-console',
    'Modern TV stand with cable management. Fits TVs up to 65 inches.',
    449.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'storage-organization' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/media-console.jpeg'],
    16,
    false,
    4.4,
    51
),
(
    'Desk Lamp',
    'desk-lamp',
    'LED desk lamp with adjustable brightness and color temperature.',
    79.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'lighting' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'office' LIMIT 1),
    ARRAY['/products/desk-lamp.jpeg'],
    55,
    false,
    4.6,
    94
),
(
    'Decorative Mirror',
    'decorative-mirror',
    'Large round mirror with brass frame. Makes rooms feel larger and brighter.',
    199.99,
    NULL,
    (SELECT id FROM categories WHERE slug = 'decor-accessories' LIMIT 1),
    (SELECT id FROM spaces WHERE slug = 'living-room' LIMIT 1),
    ARRAY['/products/mirror.jpeg'],
    28,
    false,
    4.7,
    62
)
ON CONFLICT (slug) DO NOTHING;

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Database seeding completed successfully!';
    RAISE NOTICE 'Categories: %', (SELECT COUNT(*) FROM categories);
    RAISE NOTICE 'Spaces: %', (SELECT COUNT(*) FROM spaces);
    RAISE NOTICE 'Products: %', (SELECT COUNT(*) FROM products);
END $$;
