import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/rugs", label: "Rugs" },
  { to: "/blinds", label: "Blinds" },
  { to: "/fabrics", label: "Fabrics" },
  { to: "/bath-mats", label: "Bath Mats" },
  { to: "/bedsheets", label: "Bedsheets" },
  { to: "/reviews", label: "Reviews" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onDark = ["/", "/fabrics"].includes(location.pathname) && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <>
      <header
        data-testid="main-navbar"
        className={`fixed top-0 inset-x-0 z-[120] transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled ? "bg-white/80 backdrop-blur-xl shadow-[0_1px_0_rgba(90,61,43,0.12)]" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <Link to="/" data-testid="nav-logo" className="flex items-center gap-3.5">
            <span className={`w-11 h-11 rounded-full overflow-hidden shrink-0 border transition-colors duration-500 ${onDark && !open ? "border-gold/60" : "border-gold/40"}`}>
              <img src="/assets/logo-emblem.png" alt="Weaves of Jaipur emblem" className="w-full h-full object-cover" />
            </span>
            <span className="flex flex-col leading-none">
              <span className={`font-display text-lg md:text-xl tracking-[0.18em] transition-colors duration-500 ${onDark && !open ? "text-ivory" : "text-charcoal"}`}>
                WEAVES
              </span>
              <span className="font-micro text-[9px] tracking-[0.55em] text-gold">
                OF JAIPUR
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" data-testid="nav-links">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `font-micro text-[11px] tracking-[0.28em] uppercase transition-colors duration-300 hover:text-gold ${
                    isActive ? "text-gold" : onDark ? "text-ivory/85" : "text-walnut"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:flex items-center gap-3">
            <a href="tel:7897238116" data-testid="nav-phone"
               className={`flex items-center gap-2 font-micro text-[11px] tracking-[0.2em] transition-colors duration-300 hover:text-gold ${onDark ? "text-ivory/85" : "text-walnut"}`}>
              <Phone size={13} strokeWidth={1.5} /> 78972 38116
            </a>
          </div>

          <button data-testid="nav-menu-toggle" onClick={() => setOpen(!open)} aria-label="Menu"
                  className={`lg:hidden transition-colors ${onDark && !open ? "text-ivory" : "text-charcoal"}`}>
            {open ? <X size={26} strokeWidth={1} /> : <Menu size={26} strokeWidth={1} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[110] bg-charcoal flex flex-col justify-center px-10"
          >
            {LINKS.map((l, i) => (
              <div key={l.to} className="mask-line">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink
                    to={l.to}
                    data-testid={`mobile-nav-link-${l.label.toLowerCase()}`}
                    className={({ isActive }) =>
                      `block font-display text-4xl py-3 transition-colors ${isActive ? "text-gold italic" : "text-ivory hover:text-gold"}`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              </div>
            ))}
            <p className="font-micro text-[10px] tracking-[0.4em] text-gold mt-10 uppercase">Handcrafted in Jaipur · Worldwide</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
