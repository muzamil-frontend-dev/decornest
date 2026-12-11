import { Suspense } from "react";
import { fetchProducts } from "@/app/lib/data";
import ProductsContent from "@/app/ui/ProductsContent";

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams: searchParamsPromise,
}: {
  searchParams: Promise<{
    category?: string;
    space?: string; 
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
    search?: string;
    featured?: string;
  }>;
}) {
  const searchParams = await searchParamsPromise;
  const filters = {
    category: searchParams.category,
    space: searchParams.space,
    minPrice: searchParams.minPrice ? parseFloat(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? parseFloat(searchParams.maxPrice) : undefined,
    sortBy: searchParams.sortBy,
    search: searchParams.search,
    featured: searchParams.featured === 'true',
  };

  const products = await fetchProducts(filters);

  const pageTitle = searchParams.featured === 'true' 
    ? 'Featured Products'
    : searchParams.category 
      ? `${searchParams.category.charAt(0).toUpperCase() + searchParams.category.slice(1)}`
      : searchParams.space
        ? `${searchParams.space.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} Furniture`
        : 'All Products';

  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b py-8">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold mb-2">All Products</h1>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    }>
      <ProductsContent 
        products={products} 
        pageTitle={pageTitle}
        initialFilters={filters}
      />
    </Suspense>
  );
}
