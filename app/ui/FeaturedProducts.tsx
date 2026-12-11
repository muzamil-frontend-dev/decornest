import { fetchFeaturedProducts } from "@/app/lib/data";
import FeaturedProductsClient from "@/app/ui/FeaturedProductsClient";

export default async function FeaturedProducts() {
  const products = await fetchFeaturedProducts();

  return <FeaturedProductsClient products={products} />;
}
