import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import QuoteModal from "@/components/QuoteModal";
import { BEDSHEETS, BEDSHEET_CATEGORIES } from "@/data/products";

export default function Bedsheets() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "All";
  const [query, setQuery] = useState("");
  const [quoteProduct, setQuoteProduct] = useState(null);

  const items = useMemo(() => {
    let list = BEDSHEETS.filter((s) => (cat === "All" || s.category === cat));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((s) => `${s.name} ${s.material} ${s.category} ${s.description}`.toLowerCase().includes(q));
    }
    return list;
  }, [cat, query]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="bedsheets-header">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">The Bed Collection</p>
        <MaskedOnScroll
          lines={["Bedsheets Block-Printed", "by Hand in Sanganer"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
        <RevealOnScroll delay={0.25}>
          <p className="font-body text-walnut/70 text-base max-w-xl mt-8 leading-relaxed">
            Pure cotton bedsheets hand block-printed with heritage motifs — every set includes two matching pillow covers, pre-washed and ready to sleep on.
          </p>
        </RevealOnScroll>
      </section>

      <section className="sticky top-20 z-40 bg-ivory/90 backdrop-blur-xl border-y border-walnut/10 py-4" data-testid="bedsheets-controls">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prints, motifs…"
              data-testid="bedsheets-search-input"
              className="w-full bg-white border border-walnut/20 pl-11 pr-4 py-2.5 font-body text-sm outline-none focus:border-gold transition-colors rounded-none"
            />
          </div>
          <div className="flex flex-wrap gap-2" data-testid="bedsheets-filters">
            {BEDSHEET_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setParams(c === "All" ? {} : { cat: c })}
                data-testid={`bedsheets-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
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
        <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/50 mb-10" data-testid="bedsheets-count">
          {items.length} {items.length === 1 ? "Set" : "Sets"} {cat !== "All" && `· ${cat}`}
        </p>
        {items.length === 0 ? (
          <p className="font-editorial italic text-2xl text-walnut/60 py-20 text-center" data-testid="bedsheets-empty">No prints match your search — try another word.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16" data-testid="bedsheets-grid">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onQuote={setQuoteProduct} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-charcoal text-ivory py-24 md:py-32" data-testid="bedsheets-craft">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="font-editorial italic text-gold text-xl">02</span>
              <span className="hairline w-12" />
              <span className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold">The Craft</span>
            </div>
            <MaskedOnScroll
              lines={["One Block,", "One Colour at a Time"]}
              className="font-display text-ivory text-4xl sm:text-5xl leading-[1.05] tracking-tight"
            />
            <RevealOnScroll delay={0.2}>
              <p className="font-body text-ivory/65 text-sm leading-relaxed mt-8 max-w-lg">
                Each colour in these prints is its own hand-carved teak block, dipped and pressed by eye — hundreds of impressions per sheet. No two sets are ever perfectly identical, and that is precisely the point.
              </p>
              <p className="font-editorial italic text-gold text-xl mt-8">"Imperfection is the signature of the hand."</p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.15}>
            <div className="sweep zoom-slow overflow-hidden aspect-[4/3]">
              <img src="/assets/bedsheets/sheet-06.jpg" alt="Meenakari block-printed bedsheet detail" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <QuoteModal product={quoteProduct} open={!!quoteProduct} onClose={() => setQuoteProduct(null)} />
    </motion.main>
  );
}
