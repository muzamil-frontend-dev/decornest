"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Category, Space } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface ProductFiltersProps {
  selectedCategory?: string;
  selectedSpace?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  onFilterChange: (filters: {
    category?: string;
    space?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    search?: string;
  }) => void;
}

export default function ProductFilters({
  selectedCategory,
  selectedSpace,
  minPrice,
  maxPrice,
  sortBy,
  onFilterChange
}: ProductFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [localMinPrice, setLocalMinPrice] = useState(minPrice?.toString() || '');
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice?.toString() || '');

  useEffect(() => {
    async function fetchFilters() {
      const [categoriesResult, spacesResult] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('spaces').select('*').order('name')
      ]);

      if (categoriesResult.data) setCategories(categoriesResult.data);
      if (spacesResult.data) setSpaces(spacesResult.data);
    }

    fetchFilters();
  }, []);

  function handleClearFilters() {
    setLocalMinPrice('');
    setLocalMaxPrice('');
    onFilterChange({});
  }

  function handlePriceFilter() {
    onFilterChange({
      category: selectedCategory,
      space: selectedSpace,
      minPrice: localMinPrice ? parseFloat(localMinPrice) : undefined,
      maxPrice: localMaxPrice ? parseFloat(localMaxPrice) : undefined,
      sortBy
    });
  }

  const hasActiveFilters = selectedCategory || selectedSpace || minPrice || maxPrice;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={handleClearFilters}>
            <XMarkIcon className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>

      <div>
        <h4 className="font-semibold mb-3">Sort By</h4>
        <select
          className="w-full p-2 border rounded-md"
          value={sortBy || ''}
          onChange={(e) => onFilterChange({ 
            category: selectedCategory,
            space: selectedSpace,
            minPrice,
            maxPrice,
            sortBy: e.target.value || undefined 
          })}
        >
          <option value="">Featured</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest First</option>
        </select>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Category</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              checked={!selectedCategory}
              onChange={() => onFilterChange({ 
                space: selectedSpace,
                minPrice,
                maxPrice,
                sortBy 
              })}
              className="cursor-pointer"
            />
            <span>All Categories</span>
          </label>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === category.slug}
                onChange={() => onFilterChange({ 
                  category: category.slug,
                  space: selectedSpace,
                  minPrice,
                  maxPrice,
                  sortBy 
                })}
                className="cursor-pointer"
              />
              <span>{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Room Type</h4>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="space"
              checked={!selectedSpace}
              onChange={() => onFilterChange({ 
                category: selectedCategory,
                minPrice,
                maxPrice,
                sortBy 
              })}
              className="cursor-pointer"
            />
            <span>All Rooms</span>
          </label>
          {spaces.map((space) => (
            <label key={space.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="space"
                checked={selectedSpace === space.slug}
                onChange={() => onFilterChange({ 
                  category: selectedCategory,
                  space: space.slug,
                  minPrice,
                  maxPrice,
                  sortBy 
                })}
                className="cursor-pointer"
              />
              <span>{space.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-3">Price Range</h4>
        <div className="space-y-3">
          <div>
            <label className="text-sm text-gray-600">Min Price</label>
            <input
              type="number"
              placeholder="$0"
              value={localMinPrice}
              onChange={(e) => setLocalMinPrice(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Max Price</label>
            <input
              type="number"
              placeholder="$10,000"
              value={localMaxPrice}
              onChange={(e) => setLocalMaxPrice(e.target.value)}
              className="w-full p-2 border rounded-md"
            />
          </div>
          <Button onClick={handlePriceFilter} className="w-full" variant="outline">
            Apply Price Filter
          </Button>
        </div>
      </div>
    </div>
  );
}
