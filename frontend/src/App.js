import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { Toaster } from "@/components/ui/sonner";
import { ShopProvider } from "@/store/ShopContext";
import { SmoothScroll } from "@/motion/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { Loader } from "@/components/layout/Loader";
import { OfferPill } from "@/components/layout/OfferPill";
import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import Product from "@/pages/Product";
import Contact from "@/pages/Contact";
import Returns from "@/pages/Returns";
import Policy from "@/pages/Policy";
import Track from "@/pages/Track";
import Cart from "@/pages/Cart";
import Search from "@/pages/Search";
import Wishlist from "@/pages/Wishlist";
import { FAQ, SizeGuidePage, Account, NotFound } from "@/pages/Misc";
import { About, ManifestoPage } from "@/pages/Editorial";

function Curtain() {
  const { pathname } = useLocation();
  return <motion.div key={pathname} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] origin-top bg-[var(--cobalt)]" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }} />;
}

function Shell() {
  const { pathname } = useLocation();
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Curtain />
      <Header />
      <main key={pathname} id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/collections/:handle" element={<Shop />} />
          <Route path="/products/:handle" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/manifesto" element={<ManifestoPage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shipping" element={<Policy kind="shipping" index="10" />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/track-order" element={<Track />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/search" element={<Search />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="/privacy" element={<Policy kind="privacy" index="16" />} />
          <Route path="/terms" element={<Policy kind="terms" index="17" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <OfferPill />
      <Toaster position="bottom-right" />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ShopProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
          <Shell />
        </ShopProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
