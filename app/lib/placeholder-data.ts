export const categories = [
  {
    name: 'Sofas',
    slug: 'sofas',
    description: 'Comfortable and stylish sofas for your living room',
    image: '/categories/sofas.jpg'
  },
  {
    name: 'Chairs',
    slug: 'chairs',
    description: 'Elegant chairs for every room',
    image: '/categories/chairs.jpg'
  },
  {
    name: 'Beds',
    slug: 'beds',
    description: 'Quality beds for a good night sleep',
    image: '/categories/beds.jpg'
  },
  {
    name: 'Tables',
    slug: 'tables',
    description: 'Dining and coffee tables for your home',
    image: '/categories/tables.jpg'
  },
  {
    name: 'Storage',
    slug: 'storage',
    description: 'Wardrobes, cabinets, and storage solutions',
    image: '/categories/storage.jpg'
  },
  {
    name: 'Lighting',
    slug: 'lighting',
    description: 'Lamps, chandeliers, and lighting fixtures',
    image: '/categories/lighting.jpg'
  }
];

export const spaces = [
  {
    name: 'Living Room',
    slug: 'living-room',
    description: 'Furniture for your living space',
    image: '/spaces/living-room.jpg'
  },
  {
    name: 'Bedroom',
    slug: 'bedroom',
    description: 'Create your perfect bedroom',
    image: '/spaces/bedroom.jpg'
  },
  {
    name: 'Dining Room',
    slug: 'dining-room',
    description: 'Elegant dining furniture',
    image: '/spaces/dining-room.jpg'
  },
  {
    name: 'Office',
    slug: 'office',
    description: 'Professional office furniture',
    image: '/spaces/office.jpg'
  },
  {
    name: 'Kitchen',
    slug: 'kitchen',
    description: 'Kitchen furniture and accessories',
    image: '/spaces/kitchen.jpg'
  },
  {
    name: 'Outdoor',
    slug: 'outdoor',
    description: 'Patio and garden furniture',
    image: '/spaces/outdoor.jpg'
  }
];

export const products = [
  {
    name: 'Modern Sofa',
    slug: 'modern-sofa',
    description: 'A beautiful modern sofa perfect for any living room. Features comfortable cushions and durable fabric.',
    price: 499.99,
    discount_price: 449.99,
    category_slug: 'sofas',
    space_slug: 'living-room',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 15,
    featured: true,
    rating: 4.5,
    review_count: 28,
    specifications: {
      dimensions: '84" W x 36" D x 33" H',
      material: 'Fabric',
      color: 'Gray',
      weight: '150 lbs'
    }
  },
  {
    name: 'Wooden Chair',
    slug: 'wooden-chair',
    description: 'Classic wooden chair with ergonomic design. Perfect for dining rooms or offices.',
    price: 149.99,
    category_slug: 'chairs',
    space_slug: 'dining-room',
    images: ['/products/wooden-chair.jpg'],
    stock_quantity: 30,
    featured: true,
    rating: 4.3,
    review_count: 15,
    specifications: {
      dimensions: '18" W x 20" D x 36" H',
      material: 'Oak Wood',
      color: 'Natural',
      weight: '25 lbs'
    }
  },
  {
    name: 'King Size Bed',
    slug: 'king-size-bed',
    description: 'Luxurious king size bed with padded headboard. Includes sturdy wooden frame.',
    price: 799.99,
    discount_price: 699.99,
    category_slug: 'beds',
    space_slug: 'bedroom',
    images: ['/products/king-size-bed.jpg'],
    stock_quantity: 8,
    featured: true,
    rating: 4.8,
    review_count: 42,
    specifications: {
      dimensions: '76" W x 80" L x 48" H',
      material: 'Wood and Upholstery',
      color: 'Dark Brown',
      weight: '200 lbs'
    }
  },
  {
    name: 'Dining Table Set',
    slug: 'dining-table-set',
    description: 'Complete dining table set with 6 chairs. Made from high-quality materials.',
    price: 699.99,
    category_slug: 'tables',
    space_slug: 'dining-room',
    images: ['/products/dining-table-set.jpeg'],
    stock_quantity: 12,
    featured: true,
    rating: 4.6,
    review_count: 35,
    specifications: {
      dimensions: '72" W x 36" D x 30" H',
      material: 'Solid Wood',
      color: 'Espresso',
      weight: '180 lbs'
    }
  },
  {
    name: 'Leather Recliner',
    slug: 'leather-recliner',
    description: 'Premium leather recliner with multiple positions. Ultimate comfort for your living room.',
    price: 599.99,
    discount_price: 529.99,
    category_slug: 'chairs',
    space_slug: 'living-room',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 10,
    featured: false,
    rating: 4.7,
    review_count: 22,
    specifications: {
      dimensions: '32" W x 38" D x 40" H',
      material: 'Genuine Leather',
      color: 'Brown',
      weight: '85 lbs'
    }
  },
  {
    name: 'Coffee Table',
    slug: 'coffee-table',
    description: 'Modern coffee table with glass top and wooden frame. Perfect centerpiece for your living room.',
    price: 249.99,
    category_slug: 'tables',
    space_slug: 'living-room',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 20,
    featured: false,
    rating: 4.4,
    review_count: 18,
    specifications: {
      dimensions: '48" W x 24" D x 18" H',
      material: 'Glass and Wood',
      color: 'Natural/Clear',
      weight: '45 lbs'
    }
  },
  {
    name: 'Office Desk',
    slug: 'office-desk',
    description: 'Spacious office desk with multiple drawers. Perfect for home or professional office.',
    price: 349.99,
    category_slug: 'tables',
    space_slug: 'office',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 15,
    featured: false,
    rating: 4.5,
    review_count: 30,
    specifications: {
      dimensions: '60" W x 30" D x 30" H',
      material: 'Engineered Wood',
      color: 'Black',
      weight: '95 lbs'
    }
  },
  {
    name: 'Queen Bed Frame',
    slug: 'queen-bed-frame',
    description: 'Elegant queen bed frame with modern design. Easy assembly and sturdy construction.',
    price: 449.99,
    category_slug: 'beds',
    space_slug: 'bedroom',
    images: ['/products/king-size-bed.jpg'],
    stock_quantity: 18,
    featured: false,
    rating: 4.4,
    review_count: 26,
    specifications: {
      dimensions: '60" W x 80" L x 42" H',
      material: 'Metal and Wood',
      color: 'White',
      weight: '120 lbs'
    }
  },
  {
    name: 'Velvet Armchair',
    slug: 'velvet-armchair',
    description: 'Luxurious velvet armchair with gold-finished legs. Adds elegance to any room.',
    price: 329.99,
    discount_price: 299.99,
    category_slug: 'chairs',
    space_slug: 'living-room',
    images: ['/products/wooden-chair.jpg'],
    stock_quantity: 12,
    featured: true,
    rating: 4.6,
    review_count: 19,
    specifications: {
      dimensions: '28" W x 32" D x 35" H',
      material: 'Velvet Upholstery',
      color: 'Navy Blue',
      weight: '40 lbs'
    }
  },
  {
    name: 'Sectional Sofa',
    slug: 'sectional-sofa',
    description: 'Large L-shaped sectional sofa with chaise lounge. Perfect for family gatherings.',
    price: 1299.99,
    discount_price: 1149.99,
    category_slug: 'sofas',
    space_slug: 'living-room',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 5,
    featured: true,
    rating: 4.8,
    review_count: 45,
    specifications: {
      dimensions: '120" W x 85" D x 34" H',
      material: 'Fabric and Foam',
      color: 'Charcoal',
      weight: '250 lbs'
    }
  },
  {
    name: 'Bookshelf',
    slug: 'bookshelf',
    description: 'Tall wooden bookshelf with 5 shelves. Great for books, decor, and storage.',
    price: 199.99,
    category_slug: 'storage',
    space_slug: 'office',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 25,
    featured: false,
    rating: 4.3,
    review_count: 14,
    specifications: {
      dimensions: '36" W x 14" D x 72" H',
      material: 'Engineered Wood',
      color: 'Walnut',
      weight: '65 lbs'
    }
  },
  {
    name: 'Nightstand',
    slug: 'nightstand',
    description: 'Compact nightstand with 2 drawers. Perfect bedside companion.',
    price: 129.99,
    category_slug: 'storage',
    space_slug: 'bedroom',
    images: ['/products/king-size-bed.jpg'],
    stock_quantity: 40,
    featured: false,
    rating: 4.2,
    review_count: 12,
    specifications: {
      dimensions: '20" W x 18" D x 24" H',
      material: 'Wood',
      color: 'White',
      weight: '30 lbs'
    }
  },
  {
    name: 'Floor Lamp',
    slug: 'floor-lamp',
    description: 'Modern floor lamp with adjustable head. Provides excellent reading light.',
    price: 89.99,
    category_slug: 'lighting',
    space_slug: 'living-room',
    images: ['/products/modern-sofa.jpeg'],
    stock_quantity: 35,
    featured: false,
    rating: 4.4,
    review_count: 20,
    specifications: {
      dimensions: '12" W x 12" D x 62" H',
      material: 'Metal and Fabric',
      color: 'Black',
      weight: '12 lbs'
    }
  },
  {
    name: 'Outdoor Patio Set',
    slug: 'outdoor-patio-set',
    description: 'Weather-resistant patio set with table and 4 chairs. Perfect for outdoor dining.',
    price: 549.99,
    category_slug: 'tables',
    space_slug: 'outdoor',
    images: ['/products/dining-table-set.jpeg'],
    stock_quantity: 10,
    featured: false,
    rating: 4.5,
    review_count: 17,
    specifications: {
      dimensions: '60" W x 36" D x 30" H',
      material: 'Aluminum and Wicker',
      color: 'Brown',
      weight: '120 lbs'
    }
  },
  {
    name: 'Bar Stool Set',
    slug: 'bar-stool-set',
    description: 'Set of 2 adjustable bar stools with backrest. Modern design for kitchen counter.',
    price: 179.99,
    category_slug: 'chairs',
    space_slug: 'kitchen',
    images: ['/products/wooden-chair.jpg'],
    stock_quantity: 22,
    featured: false,
    rating: 4.3,
    review_count: 16,
    specifications: {
      dimensions: '16" W x 16" D x 36-44" H',
      material: 'Metal and Faux Leather',
      color: 'Black',
      weight: '35 lbs (set)'
    }
  }
];
