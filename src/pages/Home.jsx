import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, Hand, Globe2, Gem, Ruler, Leaf, BadgeCheck, Star } from "lucide-react";
import { MaskedLines, RevealOnScroll, MaskedOnScroll } from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import EditorialMarquee from "@/components/Marquee";
import Avatar from "@/components/Avatar";
import QuoteModal from "@/components/QuoteModal";
import { CATEGORIES_HOME, FEATURED, TESTIMONIALS } from "@/data/products";

const EASE = [0.22, 1, 0.36, 1];

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1800;
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section ref={ref} data-testid="hero-section" className="relative h-screen min-h-[640px] overflow-hidden bg-charcoal">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <video
          className="w-full h-full object-cover"
          src="/assets/hero.mp4"
          poster="/assets/hero-poster.jpg"
          autoPlay muted loop playsInline
          data-testid="hero-video"
        />
      </motion.div>
      <div className="absolute inset-0 bg-charcoal/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />

      <motion.div style={{ opacity }} className="relative z-10 h-full max-w-[1500px] mx-auto px-6 md:px-10 flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.8, ease: EASE }}
          className="font-micro text-[11px] tracking-[0.55em] uppercase text-gold mb-8"
          data-testid="hero-brand-label"
        >
          Weaves of Jaipur
        </motion.p>
        <MaskedLines
          as="h1"
          delay={2.7}
          lines={["Where Heritage", "Meets Luxury Living"]}
          className="font-display text-ivory text-5xl sm:text-6xl lg:text-8xl leading-[1.02] tracking-tight max-w-5xl"
          lineClassName={["", "text-gold italic"]}
        />
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.3, duration: 0.9, ease: EASE }}
          className="font-body text-ivory/80 text-base md:text-lg max-w-xl mt-8 leading-relaxed"
          data-testid="hero-subheading"
        >
          Handcrafted rugs and premium blinds designed to transform homes, hotels, villas, offices and luxury spaces across the world.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5, duration: 0.9, ease: EASE }}
          className="flex flex-wrap gap-4 mt-10"
        >
          <Link to="/rugs" data-testid="hero-explore-rugs"
                className="group bg-gold text-charcoal font-micro text-[11px] tracking-[0.35em] uppercase px-9 py-4 flex items-center gap-3 hover:bg-ivory transition-colors duration-500">
            Explore Rugs <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link to="/blinds" data-testid="hero-explore-blinds"
                className="group border border-ivory/50 text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-9 py-4 flex items-center gap-3 hover:border-gold hover:text-gold transition-colors duration-500">
            Explore Blinds <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="font-micro text-[9px] tracking-[0.5em] uppercase text-ivory/60">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                     className="w-px h-10 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}

function Categories() {
  return (
    <section data-testid="featured-categories" className="py-28 md:py-36 max-w-[1500px] mx-auto px-6 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <SectionHeading index="01" label="Collections" title={["Crafted for Every", "Kind of Space"]} />
        <RevealOnScroll delay={0.2}>
          <p className="font-body text-walnut/70 text-sm max-w-xs leading-relaxed md:text-right">
            Eight signature worlds — from hand-knotted heirlooms to whisper-quiet motorized blinds.
          </p>
        </RevealOnScroll>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 auto-rows-[240px] md:auto-rows-[230px] gap-5 [grid-flow:dense]">
        {CATEGORIES_HOME.map((c, i) => (
          <RevealOnScroll key={c.name} delay={(i % 4) * 0.07} className={c.span}>
            <Link to={c.to} data-testid={`category-card-${c.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="sweep group relative block w-full h-full overflow-hidden bg-sand">
              <img src={c.image} alt={c.name} loading="lazy"
                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
              <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between">
                <h3 className="font-display text-2xl text-ivory">{c.name}</h3>
                <span className="w-9 h-9 border border-ivory/40 flex items-center justify-center text-ivory group-hover:bg-gold group-hover:border-gold group-hover:text-charcoal transition-colors duration-500">
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </span>
              </div>
            </Link>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}

const PILLARS = [
  { icon: Hand, title: "Handmade Excellence", text: "Every knot tied by hand on traditional looms by third-generation master weavers." },
  { icon: Globe2, title: "Worldwide Shipping", text: "White-glove, fully insured delivery to over 25 countries — from Jaipur to your door." },
  { icon: Gem, title: "Premium Materials", text: "New Zealand wool, mulberry silk, bamboo viscose and natural dyes, nothing less." },
  { icon: Ruler, title: "Custom Sizes", text: "Made-to-measure rugs and blinds in any dimension, palette or pattern you imagine." },
  { icon: Leaf, title: "Sustainable Manufacturing", text: "Solar-powered ateliers, azo-free dyes and fair wages across our entire supply chain." },
  { icon: BadgeCheck, title: "International Quality", text: "Export-grade inspection on every piece — trusted by hotels and designers worldwide." },
];

function WhyUs() {
  return (
    <section data-testid="why-choose-us" className="py-28 md:py-36 bg-sand/60">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeading index="02" label="The Manifesto" title={["Why the World", "Chooses Jaipur"]} align="center" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 mt-20">
          {PILLARS.map((p, i) => (
            <RevealOnScroll key={p.title} delay={(i % 3) * 0.1}>
              <div className="group" data-testid={`pillar-${p.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="flex items-baseline gap-4 mb-5">
                  <span className="font-editorial italic text-4xl text-gold/70 group-hover:text-gold transition-colors duration-500">{String(i + 1).padStart(2, "0")}</span>
                  <p.icon size={26} strokeWidth={1} className="text-walnut group-hover:text-gold transition-colors duration-500" />
                </div>
                <h3 className="font-display text-2xl text-charcoal mb-3">{p.title}</h3>
                <p className="font-body text-sm text-walnut/70 leading-relaxed">{p.text}</p>
                <div className="hairline w-0 group-hover:w-full transition-[width] duration-700 mt-6" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCollection() {
  return (
    <section data-testid="featured-collection" className="py-28 md:py-36 max-w-[1500px] mx-auto px-6 md:px-10">
      <SectionHeading index="03" label="Featured Collection" title={["Pieces That", "Command a Room"]} />
      <div className="mt-20 space-y-24 md:space-y-32">
        {FEATURED.map((f, i) => (
          <div key={f.name} className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-center ${i % 2 ? "" : ""}`}>
            <RevealOnScroll className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <div className="sweep zoom-slow overflow-hidden aspect-[16/10] bg-sand">
                <img src={f.image} alt={f.name} loading="lazy" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.15} className={`md:col-span-5 ${i % 2 ? "md:order-1 md:text-right" : ""}`}>
              <span className="font-editorial italic text-gold text-xl">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-3xl md:text-4xl text-charcoal mt-3">{f.name}</h3>
              <p className="font-editorial italic text-walnut text-lg mt-2">{f.description}</p>
              <Link to={f.to} data-testid={`featured-view-${i}`}
                    className={`inline-flex items-center gap-3 mt-7 font-micro text-[11px] tracking-[0.35em] uppercase text-walnut hover:text-gold transition-colors duration-300 group ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                View Collection
                <span className="w-8 h-px bg-gold group-hover:w-12 transition-[width] duration-500" />
              </Link>
            </RevealOnScroll>
          </div>
        ))}
      </div>
    </section>
  );
}

function Craftsmanship() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} data-testid="craftsmanship-section" className="bg-charcoal text-ivory overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="relative overflow-hidden min-h-[50vh]">
          <motion.img
            src="/assets/rugs/rug-09.jpg"
            alt="Artisan weaving on a traditional loom"
            style={{ y }}
            className="absolute inset-0 w-full h-[116%] object-cover animate-kenburns"
          />
          <div className="absolute inset-0 bg-charcoal/25" />
          <div className="absolute bottom-8 left-8 flex gap-8">
            {[["400+", "Knots / sq inch"], ["14", "Weeks on the loom"], ["3", "Generations"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl text-gold">{n}</p>
                <p className="font-micro text-[9px] tracking-[0.3em] uppercase text-ivory/70 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center px-6 md:px-16 py-20 lg:py-0">
          <div>
            <SectionHeading dark index="04" label="Craftsmanship" title={["Woven by Hand,", "Finished by Heart"]} />
            <RevealOnScroll delay={0.2}>
              <p className="font-body text-ivory/70 text-base leading-relaxed mt-8 max-w-lg">
                In the narrow lanes of Jaipur, our weavers still work the way their grandfathers did — warp by warp, weft by weft. Each rug carries the rhythm of the loom, the patience of natural dyes, and a signature the machine can never imitate.
              </p>
              <p className="font-editorial italic text-gold text-xl mt-8">
                "A machine makes a carpet. Hands make an heirloom."
              </p>
              <Link to="/about" data-testid="craftsmanship-read-story"
                    className="inline-flex items-center gap-3 mt-10 border border-ivory/30 text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-8 py-4 hover:border-gold hover:text-gold transition-colors duration-500">
                Read Our Story <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsPreview() {
  const items = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section data-testid="testimonials-preview" className="py-28 md:py-36 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <SectionHeading index="05" label="Client Voices" title={["Loved Across", "Continents"]} />
        <RevealOnScroll delay={0.2}>
          <Link to="/reviews" data-testid="testimonials-view-all"
                className="inline-flex items-center gap-3 font-micro text-[11px] tracking-[0.35em] uppercase text-walnut hover:text-gold transition-colors group">
            All Reviews <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </RevealOnScroll>
      </div>
      <div className="relative">
        <motion.div
          className="flex gap-6 w-max px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 55, ease: "linear" }}
          whileHover={{ animationPlayState: "paused" }}
          data-testid="testimonials-track"
        >
          {items.map((t, i) => (
            <div key={i} className="w-[340px] md:w-[400px] shrink-0 bg-white border border-walnut/10 p-8 hover:border-gold/50 transition-colors duration-500">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={14} className="fill-gold text-gold" strokeWidth={1} />
                ))}
              </div>
              <p className="font-editorial text-xl text-charcoal leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-7">
                <Avatar src={t.avatar} name={t.name} />
                <div>
                  <p className="font-display text-base text-charcoal">{t.name}</p>
                  <p className="font-micro text-[10px] tracking-[0.25em] uppercase text-walnut/60 mt-0.5">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ivory to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ivory to-transparent pointer-events-none" />
      </div>
    </section>
  );
}

const ROUTES = ["New York", "London", "Dubai", "Singapore", "Sydney", "Milan"];

function GlobalPresence() {
  return (
    <section data-testid="global-presence" className="bg-charcoal text-ivory py-28 md:py-36 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 font-display text-[22vw] leading-none text-outline-ivory select-none pointer-events-none">Jaipur</div>
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative">
        <SectionHeading dark index="06" label="Global Presence" title={["From the Pink City", "to the World"]} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mt-20">
          {[
            [500, "+", "Happy Clients"],
            [25, "+", "Countries Served"],
            [1200, "+", "Premium Designs"],
            [300, "+", "Custom Projects"],
          ].map(([n, s, l], i) => (
            <RevealOnScroll key={l} delay={i * 0.1}>
              <div data-testid={`stat-${l.toLowerCase().replace(/\s+/g, "-")}`}>
                <p className="font-display text-5xl md:text-6xl text-gold"><Counter to={n} suffix={s} /></p>
                <div className="hairline w-16 my-4" />
                <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-ivory/60">{l}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        <RevealOnScroll delay={0.2}>
          <div className="mt-20 border-t border-ivory/10 pt-10">
            <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-gold mb-8">Now Shipping — Jaipur to</p>
            <div className="flex flex-wrap gap-x-10 gap-y-5">
              {ROUTES.map((city, i) => (
                <span key={city} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse-dot" style={{ animationDelay: `${i * 0.3}s` }} />
                  <span className="font-editorial italic text-2xl text-ivory/85">{city}</span>
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function CTA() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} data-testid="cta-section" className="relative py-40 md:py-56 overflow-hidden">
      <motion.img src="/assets/rugs_life/ruglife-03.jpg" alt="Luxury interior with handcrafted rug"
                  style={{ y }} className="absolute inset-0 w-full h-[124%] object-cover" />
      <div className="absolute inset-0 bg-charcoal/60" />
      <div className="relative z-10 text-center px-6">
        <MaskedOnScroll
          lines={["Bring Timeless Elegance", "Into Your Space"]}
          className="font-display text-ivory text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight"
        />
        <RevealOnScroll delay={0.3}>
          <Link to="/contact" data-testid="cta-get-in-touch"
                className="inline-flex items-center gap-3 mt-12 bg-gold text-charcoal font-micro text-[11px] tracking-[0.35em] uppercase px-10 py-5 hover:bg-ivory transition-colors duration-500 group">
            Get In Touch <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default function Home() {
  const [quoteProduct, setQuoteProduct] = useState(null);
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <Hero />
      <EditorialMarquee />
      <Categories />
      <WhyUs />
      <FeaturedCollection />
      <Craftsmanship />
      <TestimonialsPreview />
      <GlobalPresence />
      <CTA />
      <QuoteModal product={quoteProduct} open={!!quoteProduct} onClose={() => setQuoteProduct(null)} />
    </motion.main>
  );
}
