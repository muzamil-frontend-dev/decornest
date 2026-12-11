"use client";

import { Product } from "@/lib/types";
import ProductGrid from "@/app/ui/ProductGrid";
import ProductFilters from "@/app/ui/ProductFilters";

interface ProductsContentProps {
  products: Product[];
  pageTitle: string;
  initialFilters: {
    category?: string;
    space?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    search?: string;
  };
}

export default function ProductsContent({
  products,
  pageTitle,
  initialFilters,
}: ProductsContentProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">{pageTitle}</h1>
          <p className="text-gray-600">{products.length} products found</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="sticky top-4 bg-white p-6 rounded-lg shadow-sm">
              <ProductFilters
                selectedCategory={initialFilters.category}
                selectedSpace={initialFilters.space}
                minPrice={initialFilters.minPrice}
                maxPrice={initialFilters.maxPrice}
                sortBy={initialFilters.sortBy}
                onFilterChange={() => {}}
              />
            </div>
          </aside>

          <main className="lg:col-span-3">
            <ProductGrid products={products} loading={false} />
          </main>
        </div>
      </div>
    </div>
  );
}
