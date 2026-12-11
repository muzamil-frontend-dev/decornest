"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { useCart } from "@/lib/store/cartStore";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCartIcon, StarIcon } from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";
import Autoplay from "embla-carousel-autoplay";

interface FeaturedProductsClientProps {
  products: Product[];
}

export default function FeaturedProductsClient({ products }: FeaturedProductsClientProps) {
  const { addToCart } = useCart();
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

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
          <p className="text-gray-600 text-lg">Handpicked furniture pieces for your home</p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true
          }}
          plugins={[Autoplay({ delay: 3000, stopOnInteraction: true })]}
          className="w-full"
        >
          <CarouselContent>
            {products.map((product) => (
              <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/4">
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0">
                    <Link href={`/products/${product.slug}`}>
                      <div className="relative h-64 overflow-hidden bg-gray-100">
                        <Image
                          src={product.images[0] || '/products/modern-sofa.jpeg'}
                          alt={product.name}
                          fill
                          className="object-cover hover:scale-110 transition-transform duration-300"
                        />
                        {product.discount_price && (
                          <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            Sale
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/products/${product.slug}`}>
                        <h3 className="font-semibold text-lg mb-2 hover:text-blue-600">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 mb-2">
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
                        <div>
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
                      </div>
                      <Button 
                        className="w-full" 
                        size="sm"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCartIcon className="h-4 w-4 mr-2" />
                        {addedProducts.has(product.id) ? 'Added!' : 'Add to Cart'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0" />
          <CarouselNext className="right-0" />
        </Carousel>
      </div>
    </section>
  );
}
