import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import QuoteModal from "@/components/QuoteModal";
import { RUGS, RUG_CATEGORIES } from "@/data/products";
import { CATALOGUE_RUGS } from "@/data/rugsCatalogue";

const ALL_RUGS = [...RUGS, ...CATALOGUE_RUGS];

export default function Rugs() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "All";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [quoteProduct, setQuoteProduct] = useState(null);

  const items = useMemo(() => {
    let list = ALL_RUGS.filter((r) => (cat === "All" || r.category === cat));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((r) => `${r.name} ${r.material} ${r.category} ${r.description}`.toLowerCase().includes(q));
    }
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "cat") list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [cat, query, sort]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="rugs-header">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">The Rug Atelier</p>
        <MaskedOnScroll
          lines={["Handmade Rugs &", "Designer Carpets"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
        <RevealOnScroll delay={0.25}>
          <p className="font-body text-walnut/70 text-base max-w-xl mt-8 leading-relaxed">
            Hand-knotted, hand-tufted and hand-loomed in Jaipur — 100+ designs in wool, silk and bespoke commissions, in every size imaginable.
          </p>
        </RevealOnScroll>
      </section>

      <section className="sticky top-20 z-40 bg-ivory/90 backdrop-blur-xl border-y border-walnut/10 py-4" data-testid="rugs-controls">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rugs, materials…"
              data-testid="rugs-search-input"
              className="w-full bg-white border border-walnut/20 pl-11 pr-4 py-2.5 font-body text-sm outline-none focus:border-gold transition-colors rounded-none"
            />
          </div>
          <div className="flex flex-wrap gap-2 flex-1" data-testid="rugs-filters">
            {RUG_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setParams(c === "All" ? {} : { cat: c })}
                data-testid={`rugs-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                className={`font-micro text-[10px] tracking-[0.2em] uppercase px-4 py-2.5 border transition-colors duration-300 ${
                  cat === c ? "bg-charcoal text-ivory border-charcoal" : "border-walnut/25 text-walnut hover:border-gold hover:text-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            data-testid="rugs-sort-select"
            className="bg-white border border-walnut/20 px-4 py-2.5 font-micro text-[10px] tracking-[0.2em] uppercase text-walnut outline-none focus:border-gold rounded-none"
          >
            <option value="featured">Featured</option>
            <option value="az">Name A–Z</option>
            <option value="za">Name Z–A</option>
            <option value="cat">By Category</option>
          </select>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-[1500px] mx-auto px-6 md:px-10">
        <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/50 mb-10" data-testid="rugs-count">
          {items.length} {items.length === 1 ? "Piece" : "Pieces"} {cat !== "All" && `· ${cat}`}
        </p>
        {items.length === 0 ? (
          <p className="font-editorial italic text-2xl text-walnut/60 py-20 text-center" data-testid="rugs-empty">No pieces match your search — try another word.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16" data-testid="rugs-grid">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onQuote={setQuoteProduct} />
            ))}
          </div>
        )}
      </section>

      <QuoteModal product={quoteProduct} open={!!quoteProduct} onClose={() => setQuoteProduct(null)} />
    </motion.main>
  );
}
