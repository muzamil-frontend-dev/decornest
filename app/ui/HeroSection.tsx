"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative h-[600px] bg-gradient-to-r from-gray-900 to-gray-700 text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/products/modern-sofa.jpeg')" }}
      />
      <div className="relative container mx-auto h-full flex items-center">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Transform Your Space
          </h1>
          <p className="text-xl md:text-2xl text-gray-200">
            Discover premium furniture that brings comfort and style to your home
          </p>
          <div className="flex gap-4">
            <Link href="/products">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200">
                Shop Now
              </Button>
            </Link>
            <Link href="/products?featured=true">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                View Featured
              </Button>
            </Link>
          </div>
          <div className="flex gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold">500+</p>
              <p className="text-gray-300">Products</p>
            </div>
            <div>
              <p className="text-3xl font-bold">10K+</p>
              <p className="text-gray-300">Happy Customers</p>
            </div>
            <div>
              <p className="text-3xl font-bold">Free</p>
              <p className="text-gray-300">Shipping</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
