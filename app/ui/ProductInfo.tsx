"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, Category, Space } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/store/cartStore";
import { useWishlist } from "@/lib/store/wishlistStore";
import { 
  ShoppingCartIcon, 
  HeartIcon, 
  StarIcon,
  TruckIcon,
  ShieldCheckIcon 
} from "@heroicons/react/24/outline";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

interface ProductInfoProps {
  product: Product;
  category: Category | null;
  space: Space | null;
}

export default function ProductInfo({ product, category, space }: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, Math.min(product.stock_quantity, quantity + delta));
    setQuantity(newQuantity);
  };

  const discount = product.discount_price 
    ? Math.round(((product.price - product.discount_price) / product.price) * 100)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <Link href="/products" className="hover:text-blue-600">Products</Link>
          {category && (
            <>
              <span>/</span>
              <Link href={`/products?category=${category.slug}`} className="hover:text-blue-600">
                {category.name}
              </Link>
            </>
          )}
        </div>
        <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
        
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              i < Math.floor(product.rating) ? (
                <StarIconSolid key={i} className="h-5 w-5 text-yellow-400" />
              ) : (
                <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
              )
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {product.rating.toFixed(1)} ({product.review_count} reviews)
          </span>
        </div>
      </div>

      <div className="border-t border-b py-4">
        <div className="flex items-baseline gap-4">
          {product.discount_price ? (
            <>
              <span className="text-4xl font-bold text-red-600">
                ${product.discount_price}
              </span>
              <span className="text-2xl text-gray-500 line-through">
                ${product.price}
              </span>
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                Save {discount}%
              </span>
            </>
          ) : (
            <span className="text-4xl font-bold">${product.price}</span>
          )}
        </div>
        
        <div className="mt-3">
          {product.stock_quantity > 0 ? (
            <p className="text-green-600 font-medium">
              In Stock ({product.stock_quantity} available)
            </p>
          ) : (
            <p className="text-red-600 font-medium">Out of Stock</p>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-2">Description</h3>
        <p className="text-gray-700 leading-relaxed">{product.description}</p>
      </div>

      {product.specifications && Object.keys(product.specifications).length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">Specifications</h3>
          <dl className="grid grid-cols-2 gap-3">
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className="bg-gray-50 p-3 rounded">
                <dt className="text-sm text-gray-600 mb-1 capitalize">
                  {key.replace(/_/g, ' ')}
                </dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {category && (
        <div className="text-sm">
          <span className="text-gray-600">Category: </span>
          <Link href={`/products?category=${category.slug}`} className="text-blue-600 hover:underline">
            {category.name}
          </Link>
        </div>
      )}

      {space && (
        <div className="text-sm">
          <span className="text-gray-600">Room: </span>
          <Link href={`/products?space=${space.slug}`} className="text-blue-600 hover:underline">
            {space.name}
          </Link>
        </div>
      )}

      <div className="border-t pt-6 space-y-4">
        <div className="flex items-center gap-4">
          <label className="font-semibold">Quantity:</label>
          <div className="flex items-center border rounded-lg">
            <button
              onClick={() => handleQuantityChange(-1)}
              className="px-4 py-2 hover:bg-gray-100"
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="px-6 py-2 border-x">{quantity}</span>
            <button
              onClick={() => handleQuantityChange(1)}
              className="px-4 py-2 hover:bg-gray-100"
              disabled={quantity >= product.stock_quantity}
            >
              +
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <Button 
            size="lg" 
            className="flex-1"
            disabled={product.stock_quantity === 0}
            onClick={() => {
              addToCart(product, quantity);
              setAdded(true);
              setTimeout(() => setAdded(false), 2000);
            }}
          >
            <ShoppingCartIcon className="h-5 w-5 mr-2" />
            {added ? 'Added to Cart!' : 'Add to Cart'}
          </Button>
          <Button 
            size="lg" 
            variant={inWishlist ? "default" : "outline"}
            onClick={() => {
              if (inWishlist) {
                removeFromWishlist(product.id);
              } else {
                addToWishlist(product);
              }
            }}
          >
            <HeartIcon className={`h-5 w-5 ${inWishlist ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </div>

      <div className="space-y-3 pt-4 border-t">
        <div className="flex items-center gap-3 text-sm">
          <TruckIcon className="h-5 w-5 text-gray-600" />
          <span>Free shipping on orders over $299</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <ShieldCheckIcon className="h-5 w-5 text-gray-600" />
          <span>30-day return policy</span>
        </div>
      </div>
    </div>
  );
}
