import { Hero } from "@/components/marketing/hero";
import { CategoryIndex } from "@/components/marketing/category-index";
import { ValueProps } from "@/components/marketing/value-props";
import { StatsBand } from "@/components/marketing/stats-band";
import { SupplierSpotlight } from "@/components/marketing/supplier-spotlight";
import { CtaBanner } from "@/components/marketing/cta-banner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryIndex />
      <ValueProps />
      <StatsBand />
      <SupplierSpotlight />
      <CtaBanner />
    </>
  );
}
