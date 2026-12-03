import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote, BadgeCheck, Globe2, ThumbsUp, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import Avatar from "@/components/Avatar";
import { TESTIMONIALS } from "@/data/products";

function Counter({ to, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / 1800, 1);
      setVal((to * (1 - Math.pow(1 - p, 3))).toFixed(decimals));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, decimals]);
  return <span ref={ref}>{val}{suffix}</span>;
}

export default function Reviews() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-20 md:pt-52 md:pb-28 text-center max-w-[1500px] mx-auto px-6 md:px-10" data-testid="reviews-hero">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">Client Reviews</p>
        <MaskedOnScroll
          lines={["Rated by the", "Homes We Live In"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
        <RevealOnScroll delay={0.3}>
          <div className="mt-12 inline-flex flex-col items-center" data-testid="overall-rating">
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span key={i} initial={{ opacity: 0, scale: 0.4 }} whileInView={{ opacity: 1, scale: 1 }}
                             viewport={{ once: true }} transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}>
                  <Star size={30} className="fill-gold text-gold" strokeWidth={1} />
                </motion.span>
              ))}
            </div>
            <p className="font-display text-6xl text-charcoal mt-6"><Counter to={4.9} decimals={1} /><span className="text-2xl text-walnut/60">/5</span></p>
            <p className="font-micro text-[10px] tracking-[0.35em] uppercase text-walnut/60 mt-3">Average Rating · 500+ Verified Reviews Worldwide</p>
          </div>
        </RevealOnScroll>
      </section>

      <section className="bg-sand/60 py-16" data-testid="reviews-stats">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { icon: Users, n: 500, s: "+", l: "Happy Clients" },
            { icon: ThumbsUp, n: 98, s: "%", l: "Would Recommend" },
            { icon: Globe2, n: 25, s: "+", l: "Countries Reviewing" },
            { icon: BadgeCheck, n: 100, s: "%", l: "Verified Purchases" },
          ].map((s, i) => (
            <RevealOnScroll key={s.l} delay={i * 0.08}>
              <div className="text-center" data-testid={`review-stat-${s.l.toLowerCase().replace(/\s+/g, "-")}`}>
                <s.icon size={22} strokeWidth={1} className="text-gold mx-auto mb-4" />
                <p className="font-display text-4xl md:text-5xl text-charcoal"><Counter to={s.n} suffix={s.s} /></p>
                <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/60 mt-2">{s.l}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="py-28 md:py-36 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="reviews-grid-section">
        <SectionHeading index="01" label="Testimonials" title={["In Their", "Own Words"]} align="center" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={t.name} delay={(i % 3) * 0.08}>
              <div className="bg-white border border-walnut/10 p-9 h-full flex flex-col hover:border-gold/50 transition-colors duration-500"
                   data-testid={`review-card-${i}`}>
                <Quote size={22} strokeWidth={1} className="text-gold mb-6" />
                <p className="font-editorial text-xl text-charcoal leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex gap-1 mt-7 mb-5">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} size={13} className="fill-gold text-gold" strokeWidth={1} />
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-5 border-t border-walnut/10">
                  <Avatar src={t.avatar} name={t.name} />
                  <div>
                    <p className="font-display text-base text-charcoal">{t.name}</p>
                    <p className="font-micro text-[10px] tracking-[0.25em] uppercase text-walnut/60 mt-0.5">{t.location}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="relative py-32 md:py-44 overflow-hidden" data-testid="reviews-film">
        <video src="/assets/hero.mp4" poster="/assets/hero-poster.jpg" autoPlay muted loop playsInline
               className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="relative z-10 text-center px-6">
          <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-8">The Brand Film</p>
          <MaskedOnScroll
            lines={["Stories in", "Every Weave"]}
            className="font-display text-ivory text-4xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight"
          />
          <RevealOnScroll delay={0.3}>
            <p className="font-editorial italic text-ivory/80 text-2xl mt-8 max-w-2xl mx-auto">
              "Every home we furnish becomes part of our family album."
            </p>
          </RevealOnScroll>
        </div>
      </section>
    </motion.main>
  );
}
