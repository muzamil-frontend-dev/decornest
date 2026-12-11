"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCartIcon, HeartIcon, StarIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import { useCart } from "@/lib/store/cartStore";
import { useWishlist } from "@/lib/store/wishlistStore";

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedProducts(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedProducts(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-gray-200 animate-pulse h-96 rounded-lg" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-2xl text-gray-600">No products found</p>
        <p className="text-gray-500 mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
          <CardContent className="p-0">
            <div className="relative">
              <Link href={`/products/${product.slug}`}>
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <Image
                    src={product.images[0] || '/products/modern-sofa.jpeg'}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.discount_price && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                      Sale
                    </div>
                  )}
                  {product.stock_quantity === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
                      <span className="text-white text-lg font-bold">Out of Stock</span>
                    </div>
                  )}
                </div>
              </Link>
              <button 
                onClick={() => {
                  if (isInWishlist(product.id)) {
                    removeFromWishlist(product.id);
                  } else {
                    addToWishlist(product);
                  }
                }}
                className={`absolute top-2 left-2 p-2 rounded-full shadow-md transition-colors z-10 ${
                  isInWishlist(product.id) 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-white hover:bg-gray-100'
                }`}
              >
                <HeartIcon className={`h-5 w-5 ${
                  isInWishlist(product.id) ? 'text-white fill-current' : 'text-gray-700'
                }`} />
              </button>
            </div>
            
            <div className="p-4">
              <Link href={`/products/${product.slug}`}>
                <h3 className="font-semibold text-lg mb-2 hover:text-blue-600 line-clamp-2">
                  {product.name}
                </h3>
              </Link>
              
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  i < Math.floor(product.rating) ? (
                    <StarIconSolid key={i} className="h-4 w-4 text-yellow-400" />
                  ) : (
                    <StarIcon key={i} className="h-4 w-4 text-yellow-400" />
                  )
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  ({product.review_count})
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                {product.discount_price ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-red-600">
                      ${product.discount_price}
                    </span>
                    <span className="text-sm text-gray-500 line-through">
                      ${product.price}
                    </span>
                  </div>
                ) : (
                  <span className="text-xl font-bold">${product.price}</span>
                )}
              </div>

              <Button 
                className="w-full" 
                size="sm"
                disabled={product.stock_quantity === 0}
                onClick={() => handleAddToCart(product)}
              >
                <ShoppingCartIcon className="h-4 w-4 mr-2" />
                {product.stock_quantity === 0 
                  ? 'Out of Stock' 
                  : addedProducts.has(product.id) 
                    ? 'Added!' 
                    : 'Add to Cart'}
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
