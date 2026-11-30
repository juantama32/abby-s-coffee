import { getProducts } from "@/lib/products";
import type { Product } from "@/lib/types";
import { Navbar } from "@/components/Navbar";
import { Snow } from "@/components/Snow";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { BulkSection } from "@/components/sections/BulkSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { EventSection } from "@/components/sections/EventSection";
import { SocialSection } from "@/components/sections/SocialSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { Footer } from "@/components/Footer";
import { WAFloatingButton } from "@/components/WAFloatingButton";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartButton } from "@/components/cart/CartButton";
import { FloatingActions } from "@/components/FloatingActions";
import { NoScriptNotice } from "@/components/NoScriptNotice";

/** Perubahan dari /admin memicu revalidatePath, jadi interval ini hanya jaring pengaman (hemat baca Firestore). */
export const revalidate = 300;

export default async function Page() {
  let products: Product[] = [];
  try {
    products = await getProducts();
  } catch (err) {
    console.error("[page] menu gagal dimuat dari Firestore:", err);
  }

  return (
    <CartProvider products={products}>
      <NoScriptNotice />
      <Snow />
      <Navbar />
      <main id="top">
        <Hero />
        <MenuSection products={products} />
        <BulkSection />
        <TestimonialsSection />
        <GallerySection />
        <EventSection />
        <SocialSection />
        <LocationSection />
      </main>
      <Footer />
      <WAFloatingButton />
      <FloatingActions>
        <CartButton />
      </FloatingActions>
    </CartProvider>
  );
}
