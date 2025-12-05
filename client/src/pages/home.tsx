import { HeroSection } from "@/components/home/HeroSection";
import { CollectionsGrid } from "@/components/home/CollectionsGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { EditorialSection } from "@/components/home/EditorialSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function Home() {
  return (
    <div data-testid="page-home">
      <HeroSection />
      <CollectionsGrid />
      <FeaturedProducts />
      <EditorialSection />
      <NewsletterSection />
    </div>
  );
}
