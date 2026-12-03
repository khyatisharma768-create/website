import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import QuoteModal from "@/components/QuoteModal";
import { BATHMATS, BATHMAT_CATEGORIES } from "@/data/products";

export default function BathMats() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "All";
  const [query, setQuery] = useState("");
  const [quoteProduct, setQuoteProduct] = useState(null);

  const items = useMemo(() => {
    let list = BATHMATS.filter((m) => (cat === "All" || m.category === cat));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((m) => `${m.name} ${m.material} ${m.category} ${m.description}`.toLowerCase().includes(q));
    }
    return list;
  }, [cat, query]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="bathmats-header">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">The Bath Collection</p>
        <MaskedOnScroll
          lines={["Step Out", "Onto Softness"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
        <RevealOnScroll delay={0.25}>
          <p className="font-body text-walnut/70 text-base max-w-xl mt-8 leading-relaxed">
            Handloom cotton, waffle weaves and plush chenille bath mats — quick-drying, non-slip and woven to spa standards for homes and hotels.
          </p>
        </RevealOnScroll>
      </section>

      <section className="sticky top-20 z-40 bg-ivory/90 backdrop-blur-xl border-y border-walnut/10 py-4" data-testid="bathmats-controls">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bath mats…"
              data-testid="bathmats-search-input"
              className="w-full bg-white border border-walnut/20 pl-11 pr-4 py-2.5 font-body text-sm outline-none focus:border-gold transition-colors rounded-none"
            />
          </div>
          <div className="flex flex-wrap gap-2" data-testid="bathmats-filters">
            {BATHMAT_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setParams(c === "All" ? {} : { cat: c })}
                data-testid={`bathmats-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                className={`font-micro text-[10px] tracking-[0.2em] uppercase px-4 py-2.5 border transition-colors duration-300 ${
                  cat === c ? "bg-charcoal text-ivory border-charcoal" : "border-walnut/25 text-walnut hover:border-gold hover:text-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-[1500px] mx-auto px-6 md:px-10">
        <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/50 mb-10" data-testid="bathmats-count">
          {items.length} {items.length === 1 ? "Piece" : "Pieces"} {cat !== "All" && `· ${cat}`}
        </p>
        {items.length === 0 ? (
          <p className="font-editorial italic text-2xl text-walnut/60 py-20 text-center" data-testid="bathmats-empty">No pieces match your search — try another word.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16" data-testid="bathmats-grid">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onQuote={setQuoteProduct} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-sand/60 py-28 md:py-36" data-testid="bathmats-spa-edit">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="font-editorial italic text-gold text-xl">02</span>
                <span className="hairline w-12" />
                <span className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold">The Spa Bath Edit</span>
              </div>
              <MaskedOnScroll
                lines={["Bathrooms Worth", "Lingering In"]}
                className="font-display text-charcoal text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
              />
            </div>
            <RevealOnScroll delay={0.2}>
              <p className="font-body text-walnut/70 text-sm max-w-sm leading-relaxed md:text-right">
                Pair our mats with stone, marble and warm light — we supply hotels and spas across India with full bath linen programs.
              </p>
            </RevealOnScroll>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: "/assets/bathmats/bath-suite.jpg", caption: "The Marble Suite · waffle & handloom" },
              { src: "/assets/bathmats/bath-vanity.jpg", caption: "Morning Vanity · spa white" },
              { src: "/assets/bathmats/bath-tub.jpg", caption: "The Long Soak · cloud chenille" },
            ].map((s, i) => (
              <RevealOnScroll key={s.src} delay={i * 0.1}>
                <div className="sweep zoom-slow overflow-hidden aspect-[3/4] bg-sand">
                  <img src={s.src} alt={s.caption} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/50 mt-4">{s.caption}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <QuoteModal product={quoteProduct} open={!!quoteProduct} onClose={() => setQuoteProduct(null)} />
    </motion.main>
  );
}
