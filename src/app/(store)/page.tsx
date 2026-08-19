import React from "react";
import HeroBanner from "@/components/home/HeroBanner";
import CategoryGrid from "@/components/home/CategoryGrid";
import ShoppableLookbook from "@/components/home/ShoppableLookbook";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import EditorialStory from "@/components/home/EditorialStory";

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Editorial Runway Hero Slider */}
      <HeroBanner />

      {/* Visual Wardrobe Category Bento Grid */}
      <CategoryGrid />

      {/* Interactive Runway Shoppable Lookbook */}
      <ShoppableLookbook />

      {/* Bestselling Garments with Color Swatches */}
      <FeaturedProducts />

      {/* Atelier Craftsmanship & Sustainability Manifesto */}
      <EditorialStory />
    </main>
  );
}
