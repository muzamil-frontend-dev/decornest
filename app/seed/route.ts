import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { categories, spaces, products } from '@/app/lib/placeholder-data';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

export async function GET() {
  try {
    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: 'Missing environment variables. Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.' },
        { status: 500 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const results = {
      categories: 0,
      spaces: 0,
      products: 0,
    };

    // Seed categories
    console.log('Seeding categories...');
    const { data: categoryData, error: categoryError } = await supabase
      .from('categories')
      .upsert(categories, { onConflict: 'slug' })
      .select();
    
    if (categoryError) {
      console.error('Category error:', categoryError);
      throw categoryError;
    }
    results.categories = categoryData?.length || 0;

    // Seed spaces
    console.log('Seeding spaces...');
    const { data: spaceData, error: spaceError } = await supabase
      .from('spaces')
      .upsert(spaces, { onConflict: 'slug' })
      .select();
    
    if (spaceError) {
      console.error('Space error:', spaceError);
      throw spaceError;
    }
    results.spaces = spaceData?.length || 0;

    // Create maps for category and space IDs
    const categoryMap = new Map(categoryData?.map(c => [c.slug, c.id]));
    const spaceMap = new Map(spaceData?.map(s => [s.slug, s.id]));

    // Seed products
    console.log('Seeding products...');
    const productsToInsert = products.map(product => ({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      discount_price: product.discount_price,
      category_id: categoryMap.get(product.category_slug),
      space_id: product.space_slug ? spaceMap.get(product.space_slug) : null,
      images: product.images,
      stock_quantity: product.stock_quantity,
      featured: product.featured,
      rating: product.rating,
      review_count: product.review_count,
      specifications: product.specifications,
    }));

    const { data: productData, error: productError } = await supabase
      .from('products')
      .upsert(productsToInsert, { onConflict: 'slug' })
      .select();
    
    if (productError) {
      console.error('Product error:', productError);
      throw productError;
    }
    results.products = productData?.length || 0;

    return NextResponse.json({
      message: 'Database seeded successfully!',
      results: {
        categories: `${results.categories} categories seeded`,
        spaces: `${results.spaces} spaces seeded`,
        products: `${results.products} products seeded`,
      },
    });

  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json(
      { 
        error: 'Failed to seed database', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    );
  }
}
