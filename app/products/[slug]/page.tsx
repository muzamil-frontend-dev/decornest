import { notFound } from "next/navigation";
import { fetchProductBySlug } from "@/app/lib/data";
import ProductImageGallery from "@/app/ui/ProductImageGallery";
import ProductInfo from "@/app/ui/ProductInfo";
import ProductReviews from "@/app/ui/ProductReviews";

export const dynamic = 'force-dynamic';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await fetchProductBySlug(slug);

  if (!result) {
    notFound();
  }

  const { product, category, space } = result;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ProductImageGallery
              images={product.images}
              productName={product.name}
            />
            <ProductInfo product={product} category={category} space={space} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <ProductReviews productId={product.id} />
        </div>
      </div>
    </div>
  );
}
