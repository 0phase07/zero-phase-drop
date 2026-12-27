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
import { FAQ, SizeGuidePage, NotFound } from "@/pages/Misc";
import { ManifestoPage } from "@/pages/Editorial";
import { Brand, Campaigns } from "@/pages/BrandCampaigns";
import Journal, { Article } from "@/pages/Journal";
import Checkout, { OrderConfirmed } from "@/pages/Checkout";
import Launch from "@/pages/Launch";
import { Login, Register, VerifyOtp, Forgot, Reset } from "@/pages/account/Auth";
import { AccountDashboard, OrderDetail } from "@/pages/account/Dashboard";
import { Chatbot } from "@/components/layout/Chatbot";
import { Navigate, useParams } from "react-router-dom";

function Redirect({ to }) {
  const { search } = useLocation();
  return <Navigate to={to + search} replace />;
}
function PolicyRoute() {
  const { kind } = useParams();
  return ["exchange", "cancellation"].includes(kind) ? <Policy kind={kind} index="15" /> : <NotFound />;
}

function Curtain() {
  const { pathname } = useLocation();
  return <motion.div key={pathname} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] origin-top bg-[var(--cobalt)]" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }} />;
}

function Shell() {
  const { pathname } = useLocation();
  if (pathname === "/launch") return <><SmoothScroll /><Launch /></>;
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Curtain />
      <Header />
      <main key={pathname} id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/drop" element={<Shop />} />
          <Route path="/shop" element={<Redirect to="/drop" />} />
          <Route path="/collections/:handle" element={<Shop />} />
          <Route path="/products/:handle" element={<Product />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/about" element={<Redirect to="/brand" />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<Article />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/confirmed" element={<OrderConfirmed />} />
          <Route path="/account/login" element={<Login />} />
          <Route path="/account/register" element={<Register />} />
          <Route path="/account/verify" element={<VerifyOtp />} />
          <Route path="/account/forgot" element={<Forgot />} />
          <Route path="/account/reset" element={<Reset />} />
          <Route path="/account/orders/:id" element={<OrderDetail />} />
          <Route path="/where-is-my-order" element={<Track />} />
          <Route path="/policies/:kind" element={<PolicyRoute />} />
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
          <Route path="/account" element={<AccountDashboard />} />
          <Route path="/privacy" element={<Policy kind="privacy" index="16" />} />
          <Route path="/terms" element={<Policy kind="terms" index="17" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <OfferPill />
      <Chatbot />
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
