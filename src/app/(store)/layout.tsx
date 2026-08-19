import React from "react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import WishlistDrawer from "@/components/cart/WishlistDrawer";
import QuickViewModal from "@/components/shop/QuickViewModal";

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Editorial Announcement Bar */}
      <AnnouncementBar />

      {/* Luxury Brand Navbar (Clean Storefront - No Admin Links) */}
      <Navbar />

      {/* Main Storefront Body */}
      <div className="flex-1">{children}</div>

      {/* Slide-over Cart & Wishlist Drawers */}
      <CartDrawer />
      <WishlistDrawer />

      {/* Instant Quick View Modal */}
      <QuickViewModal />

      {/* Editorial Luxury Footer */}
      <Footer />
    </>
  );
}
