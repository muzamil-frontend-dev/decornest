import HeroSection from "@/app/ui/HeroSection";
import FeaturedProducts from "@/app/ui/FeaturedProducts";
import CategoriesGrid from "@/app/ui/CategoriesGrid";
import ShopByRoom from "@/app/ui/ShopByRoom";
import PromoBanner from "@/app/ui/PromoBanner";
import Newsletter from "@/app/ui/Newsletter";

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PromoBanner />
      <FeaturedProducts />
      <CategoriesGrid />
      <ShopByRoom />
      <Newsletter />
    </main>
  );
}
