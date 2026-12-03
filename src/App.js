import { useEffect, useRef, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { AnimatePresence } from "framer-motion";
import { Toaster } from "sonner";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Rugs from "@/pages/Rugs";
import Fabrics from "@/pages/Fabrics";
import BathMats from "@/pages/BathMats";
import Bedsheets from "@/pages/Bedsheets";
import Blinds from "@/pages/Blinds";
import BlindDetail from "@/pages/BlindDetail";
import Reviews from "@/pages/Reviews";
import Contact from "@/pages/Contact";

function ScrollManager({ lenis }) {
  const { pathname } = useLocation();
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);
  return null;
}

function Shell() {
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.4, smoothWheel: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    if (loading) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [loading]);

  return (
    <div className="grain cursor-active" data-testid="app-shell">
      <Cursor />
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
      </AnimatePresence>
      <ScrollManager lenis={lenisRef.current} />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/rugs" element={<Rugs />} />
          <Route path="/fabrics" element={<Fabrics />} />
          <Route path="/bath-mats" element={<BathMats />} />
          <Route path="/bedsheets" element={<Bedsheets />} />
          <Route path="/blinds" element={<Blinds />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <WhatsAppFloat />
      <Toaster position="bottom-left" toastOptions={{
        style: { background: "#1F1F1F", color: "#F8F5F1", border: "1px solid #C89B3C", borderRadius: "2px", fontFamily: "DM Sans" },
      }} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
