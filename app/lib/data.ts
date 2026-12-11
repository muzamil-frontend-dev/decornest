import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase-server";
import { Product, Category, Space, Review, Order } from "@/lib/types";

// Read-only queries for server components. Uses the service role key, so callers
// must only pass ids they have already verified (e.g. from getCurrentUser()).
const supabase = createSupabaseAdminClient();

// Product data fetching
export async function fetchProducts(filters?: {
  category?: string;
  space?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  search?: string;
  featured?: boolean;
}) {
  try {
    let query = supabase.from("products").select("*");

    if (filters?.category) {
      const { data: categoryData } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", filters.category)
        .single();

      if (categoryData) {
        const category = categoryData as { id: string };
        query = query.eq("category_id", category.id);
      }
    }

    if (filters?.space) {
      const { data: spaceData } = await supabase
        .from("spaces")
        .select("id")
        .eq("slug", filters.space)
        .single();

      if (spaceData) {
        const space = spaceData as { id: string };
        query = query.eq("space_id", space.id);
      }
    }

    if (filters?.minPrice) {
      query = query.gte("price", filters.minPrice);
    }

    if (filters?.maxPrice) {
      query = query.lte("price", filters.maxPrice);
    }

    if (filters?.search) {
      query = query.or(
        `name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`,
      );
    }

    if (filters?.featured) {
      query = query.eq("featured", true);
    }

    switch (filters?.sortBy) {
      case "price_asc":
        query = query.order("price", { ascending: true });
        break;
      case "price_desc":
        query = query.order("price", { ascending: false });
        break;
      case "rating":
        query = query.order("rating", { ascending: false });
        break;
      case "newest":
        query = query.order("created_at", { ascending: false });
        break;
      default:
        query = query
          .order("featured", { ascending: false })
          .order("created_at", { ascending: false });
    }

    const { data, error } = await query;

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch products.");
    }

    return data as Product[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch products.");
  }
}

// Returns null when no product has this slug; throws on database errors.
export async function fetchProductBySlug(slug: string) {
  try {
    const { data: productData, error: productError } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (productError) {
      console.error("Database Error:", productError);
      throw new Error("Failed to fetch product.");
    }

    if (!productData) {
      return null;
    }

    const product = productData as Product;

    // Fetch related category
    let category: Category | null = null;
    if (product.category_id) {
      const { data: categoryData } = await supabase
        .from("categories")
        .select("*")
        .eq("id", product.category_id)
        .single();
      category = categoryData as Category | null;
    }

    // Fetch related space
    let space: Space | null = null;
    if (product.space_id) {
      const { data: spaceData } = await supabase
        .from("spaces")
        .select("*")
        .eq("id", product.space_id)
        .single();
      space = spaceData as Space | null;
    }

    return { product, category, space };
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch product.");
  }
}

export async function fetchFeaturedProducts() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("featured", true)
      .limit(8);

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch featured products.");
    }

    return data as Product[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch featured products.");
  }
}

export async function fetchCategories() {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("name");

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch categories.");
    }

    return data as Category[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch categories.");
  }
}

export async function fetchSpaces() {
  try {
    const { data, error } = await supabase
      .from("spaces")
      .select("*")
      .order("name");

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch spaces.");
    }

    return data as Space[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch spaces.");
  }
}

// Review data fetching
export async function fetchReviews(productId: string) {
  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("product_id", productId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch reviews.");
    }

    return data as Review[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch reviews.");
  }
}

// Order data fetching
export async function fetchUserOrders(userId: string) {
  try {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Database Error:", error);
      throw new Error("Failed to fetch orders.");
    }

    return data as Order[];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch orders.");
  }
}
