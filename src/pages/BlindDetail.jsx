import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { MaskedLines, RevealOnScroll } from "@/components/Reveal";
import QuoteModal from "@/components/QuoteModal";
import { BLINDS } from "@/data/products";

const FEATURES = {
  Roller: ["Smooth chain or spring operation", "Light-filtering to blackout options", "Cassette valance available", "Child-safe mechanisms"],
  Roman: ["Soft couture folds, hand-finished", "Blackout lining option", "Chain, cordless or motorized", "Dry-cleanable premium fabrics"],
  Wooden: ["Sustainable basswood & woven jute", "50mm and 63mm slat options", "Tilt wand or cord control", "Natural UV resistance"],
  Zebra: ["Dual sheer & dim-out bands", "Millimetre-precise light control", "Bottom-bar soft-close", "Motorization ready"],
  Vertical: ["89mm and 127mm vanes", "Foam-coated blackout core", "180° vane rotation", "Ideal for wide spans & doors"],
  Honeycomb: ["Cellular pockets insulate year-round", "Noticeably reduces heat gain & noise", "Soft, diffused daylight", "Cordless and motorized options"],
  Skylight: ["Tensioned for angled & overhead glazing", "Full blackout with side channels", "Rod, crank or motorized operation", "Thermal reflective backing"],
  Motorized: ["Whisper-quiet tubular motors", "App, remote & voice control", "Sunrise & sunset scheduling", "Battery or hardwired"],
};

export default function BlindDetail() {
  const { id } = useParams();
  const product = BLINDS.find((b) => b.id === id);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  if (!product) {
    return (
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-52 pb-40 text-center px-6">
        <p className="font-display text-4xl text-charcoal" data-testid="blind-not-found">This piece has left the atelier.</p>
        <Link to="/blinds" data-testid="blind-back-not-found" className="inline-flex items-center gap-3 mt-8 font-micro text-[11px] tracking-[0.35em] uppercase text-walnut hover:text-gold transition-colors">
          <ArrowLeft size={14} strokeWidth={1.5} /> Back to Blinds
        </Link>
      </motion.main>
    );
  }

  const related = BLINDS.filter((b) => b.category === product.category && b.id !== product.id).slice(0, 3);
  const features = FEATURES[product.category] || FEATURES.Roller;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-32 md:pt-40 pb-24 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="blind-detail">
        <RevealOnScroll y={20}>
          <Link to="/blinds" data-testid="blind-back-link"
                className="inline-flex items-center gap-3 font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/60 hover:text-gold transition-colors mb-12">
            <ArrowLeft size={14} strokeWidth={1.5} /> Blinds / {product.category}
          </Link>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <RevealOnScroll>
            <div
              data-testid="blind-detail-image"
              className="relative overflow-hidden bg-sand aspect-[4/5] cursor-crosshair"
              onMouseEnter={() => setZoom(true)}
              onMouseLeave={() => setZoom(false)}
              onMouseMove={onMove}
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: zoom ? "scale(1.9)" : "scale(1)", transformOrigin: origin }}
              />
              <span className={`absolute bottom-4 left-4 font-micro text-[9px] tracking-[0.35em] uppercase bg-charcoal/70 text-ivory px-4 py-2 backdrop-blur-sm transition-opacity duration-500 ${zoom ? "opacity-0" : "opacity-100"}`}>
                Hover to inspect the weave
              </span>
            </div>
          </RevealOnScroll>

          <div>
            <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-4">{product.category} Blinds · Pristine Collection</p>
            <MaskedLines
              as="h1"
              lines={[product.name]}
              className="font-display text-charcoal text-5xl sm:text-6xl leading-[1.02] tracking-tight"
            />
            <RevealOnScroll delay={0.15}>
              <p className="font-editorial italic text-walnut text-2xl mt-4">{product.material}</p>
              <p className="font-body text-walnut/75 text-base leading-relaxed mt-6 max-w-lg">{product.description}</p>

              <div className="mt-10">
                <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-walnut/50 mb-4">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <span key={s} className="border border-walnut/20 px-4 py-2 font-body text-xs text-walnut" data-testid={`blind-size-${s.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{s}</span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-walnut/50 mb-4">Colourway</p>
                <div className="flex gap-3">
                  {product.colors.map((c, i) => (
                    <span key={i} className="w-8 h-8 rounded-full border border-walnut/25 shadow-inner" style={{ backgroundColor: c }} title={c} data-testid={`blind-color-${i}`} />
                  ))}
                </div>
              </div>

              <div className="mt-10 border-t border-walnut/15 pt-8">
                <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-walnut/50 mb-5">Details</p>
                <ul className="space-y-3">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-3 font-body text-sm text-walnut/80">
                      <Check size={15} strokeWidth={1.5} className="text-gold mt-0.5 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setQuoteOpen(true)}
                data-testid="blind-detail-quote-button"
                className="group mt-12 w-full sm:w-auto bg-charcoal text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-12 py-5 flex items-center justify-center gap-3 hover:bg-gold hover:text-charcoal transition-colors duration-500"
              >
                Request a Quote <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <p className="font-body text-xs text-walnut/50 mt-4">Made to measure in Jaipur · Ships worldwide, fully insured</p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-28 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="blind-related">
          <div className="flex items-center gap-4 mb-10">
            <span className="hairline w-12" />
            <p className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold">More from {product.category}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {related.map((r) => (
              <RevealOnScroll key={r.id}>
                <Link to={`/blinds/${r.id}`} data-testid={`related-blind-${r.id}`} className="sweep zoom-slow group block">
                  <div className="overflow-hidden bg-sand aspect-[4/3]">
                    <img src={r.image} alt={r.name} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <p className="font-display text-xl text-charcoal mt-4 group-hover:text-gold transition-colors duration-300">{r.name}</p>
                  <p className="font-editorial italic text-walnut/70 text-sm mt-1">{r.material}</p>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}

      <QuoteModal product={product} open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </motion.main>
  );
}
