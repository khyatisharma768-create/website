import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import ProductCard from "@/components/ProductCard";
import QuoteModal from "@/components/QuoteModal";
import { BLINDS, BLIND_CATEGORIES } from "@/data/products";

export default function Blinds() {
  const [params, setParams] = useSearchParams();
  const cat = params.get("cat") || "All";
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [quoteProduct, setQuoteProduct] = useState(null);

  const items = useMemo(() => {
    let list = BLINDS.filter((b) => (cat === "All" || b.category === cat));
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((b) => `${b.name} ${b.material} ${b.category} ${b.description}`.toLowerCase().includes(q));
    }
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "cat") list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [cat, query, sort]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="blinds-header">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">The Blinds Atelier · Pristine Collections</p>
        <MaskedOnScroll
          lines={["Window Couture,", "Tailored to Light"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
        <RevealOnScroll delay={0.25}>
          <p className="font-body text-walnut/70 text-base max-w-xl mt-8 leading-relaxed">
            Roller, Roman, wooden, zebra, vertical, honeycomb, skylight and motorized blinds — cut to the millimetre from the Pristine Royal, Bliss, RB, RT and Jute fabric collections.
          </p>
        </RevealOnScroll>
      </section>

      <section className="sticky top-20 z-40 bg-ivory/90 backdrop-blur-xl border-y border-walnut/10 py-4" data-testid="blinds-controls">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-4 lg:items-center">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-walnut/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blinds, fabrics…"
              data-testid="blinds-search-input"
              className="w-full bg-white border border-walnut/20 pl-11 pr-4 py-2.5 font-body text-sm outline-none focus:border-gold transition-colors rounded-none"
            />
          </div>
          <div className="flex flex-wrap gap-2 flex-1" data-testid="blinds-filters">
            {BLIND_CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setParams(c === "All" ? {} : { cat: c })}
                data-testid={`blinds-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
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
            data-testid="blinds-sort-select"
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
        <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/50 mb-10" data-testid="blinds-count">
          {items.length} {items.length === 1 ? "Piece" : "Pieces"} {cat !== "All" && `· ${cat}`}
        </p>
        {items.length === 0 ? (
          <p className="font-editorial italic text-2xl text-walnut/60 py-20 text-center" data-testid="blinds-empty">No pieces match your search — try another word.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16" data-testid="blinds-grid">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onQuote={setQuoteProduct} to={`/blinds/${p.id}`} />
            ))}
          </div>
        )}
      </section>

      <section className="bg-charcoal text-ivory py-28 md:py-36 overflow-hidden" data-testid="skylight-story">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-end mb-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 mb-6">
                <span className="font-editorial italic text-gold text-xl">07</span>
                <span className="hairline w-12" />
                <span className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold">The Skylight Edit</span>
              </div>
              <MaskedOnScroll
                lines={["Light from Above,", "On Your Terms"]}
                className="font-display text-ivory text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight"
              />
            </div>
            <RevealOnScroll delay={0.2} className="lg:col-span-5">
              <p className="font-body text-ivory/70 text-sm leading-relaxed max-w-md">
                Roof windows pour in the harshest light of the day. Our tensioned skylight rollers — with blackout cores and aluminium side channels — turn attics, conservatories and double-height stairwells into rooms you can actually live in.
              </p>
              <button
                onClick={() => { setParams({ cat: "Skylight" }); window.scrollTo({ top: 0 }); }}
                data-testid="skylight-story-cta"
                className="group inline-flex items-center gap-3 mt-8 border border-ivory/30 text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-8 py-4 hover:border-gold hover:text-gold transition-colors duration-500"
              >
                Explore the Skylight Range <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </RevealOnScroll>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <RevealOnScroll className="md:col-span-7">
              <div className="sweep zoom-slow overflow-hidden aspect-[16/10]">
                <img src="https://images.unsplash.com/photo-1753807341619-734b20666497?fm=jpg&q=80&w=1600&auto=format&fit=crop"
                     alt="Modern interior with a dramatic skylight" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-ivory/50 mt-4">Double-height living · diffused by Skylight Slate</p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1} className="md:col-span-5">
              <div className="sweep zoom-slow overflow-hidden aspect-[16/10] md:aspect-auto md:h-full">
                <img src="https://images.unsplash.com/photo-1753363563295-bd0314e2a802?fm=jpg&q=80&w=1600&auto=format&fit=crop"
                     alt="Attic room with wooden beams and roof windows" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-ivory/50 mt-4">Attic suite · blackout by Skylight Onyx</p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <QuoteModal product={quoteProduct} open={!!quoteProduct} onClose={() => setQuoteProduct(null)} />
    </motion.main>
  );
}
