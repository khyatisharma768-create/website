import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eye, Target, Heart, Leaf, Award, Factory } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { RevealOnScroll, MaskedOnScroll } from "@/components/Reveal";
import EditorialMarquee from "@/components/Marquee";

const PROCESS = [
  { n: "01", title: "Sourcing", text: "New Zealand wool, mulberry silk and bamboo viscose — hand-selected at origin." },
  { n: "02", title: "Dyeing", text: "Small-batch pots of azo-free and natural dyes, matched by eye under northern light." },
  { n: "03", title: "Weaving", text: "Up to 400 knots per square inch, tied one at a time over weeks on wooden looms." },
  { n: "04", title: "Washing & Finishing", text: "Herbal washes, sun-drying and hand-shearing give each piece its final lustre." },
  { n: "05", title: "Quality & Shipping", text: "A 27-point export inspection before white-glove, insured worldwide delivery." },
];

export default function About() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section ref={heroRef} className="relative pt-40 pb-24 md:pt-52 md:pb-32 overflow-hidden" data-testid="about-hero">
        <motion.div style={{ y }} className="absolute inset-0 -z-10">
          <img src="/assets/rugs_life/ruglife-09.jpg" alt="" className="w-full h-full object-cover opacity-[0.14]" />
        </motion.div>
        <div className="max-w-[1500px] mx-auto px-6 md:px-10">
          <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">About Us</p>
          <MaskedOnScroll
            lines={["A Hundred Hands,", "One Signature"]}
            className="font-display text-charcoal text-5xl sm:text-6xl lg:text-8xl leading-[1.02] tracking-tight"
          />
          <RevealOnScroll delay={0.3}>
            <p className="font-editorial italic text-walnut text-2xl mt-8 max-w-2xl leading-relaxed">
              The story of a small Jaipur atelier that refused to let the loom fall silent.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <EditorialMarquee />

      <section className="py-28 md:py-36 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="about-story">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <SectionHeading index="01" label="Our Story" title={["Heritage,", "Re-Threaded"]} />
          </div>
          <div className="lg:col-span-7 space-y-6">
            <RevealOnScroll>
              <p className="font-body text-walnut/80 text-base leading-loose">
                <span className="font-display text-6xl float-left mr-4 mt-1 leading-[0.8] text-gold">J</span>aipur has woven for kings for three centuries. But by the time we arrived, the looms were going quiet — masters retiring, children choosing other trades, machine-made carpets flooding the markets. Weaves of Jaipur was founded on a simple refusal: this craft does not end on our watch.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.1}>
              <p className="font-body text-walnut/80 text-base leading-loose">
                We began with three weavers and one loom. Today our ateliers employ over a hundred artisans — paid fairly, trained continuously, and credited by name on every piece they create. Alongside rugs, our blinds division brings the same obsession to window couture: the Pristine collections, tailored to the millimetre.
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.15}>
              <p className="font-body text-walnut/80 text-base leading-loose">
                From a haveli in Rajasthan to penthouses in New York and hotels in Dubai, every piece that leaves Jaipur carries the same promise — heritage you can feel underfoot, quality the world can measure.
              </p>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="py-24 bg-sand/60" data-testid="about-vision">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Eye, title: "Vision", text: "A world where every beautiful space has a handmade soul — and Jaipur's looms never fall silent." },
            { icon: Target, title: "Mission", text: "To craft rugs and blinds of international quality that carry Indian heritage into contemporary living, everywhere." },
            { icon: Heart, title: "Values", text: "Hands before machines. People before margins. Patience before speed. Beauty before everything." },
          ].map((v, i) => (
            <RevealOnScroll key={v.title} delay={i * 0.1}>
              <div className="bg-ivory p-10 h-full border border-walnut/10 hover:border-gold/50 transition-colors duration-500" data-testid={`about-${v.title.toLowerCase()}`}>
                <v.icon size={28} strokeWidth={1} className="text-gold mb-6" />
                <h3 className="font-display text-3xl text-charcoal mb-4">{v.title}</h3>
                <p className="font-body text-sm text-walnut/70 leading-relaxed">{v.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="py-28 md:py-36 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="about-process">
        <SectionHeading index="02" label="The Process" title={["From Fibre", "to Floor"]} align="center" />
        <div className="mt-20 grid grid-cols-1 md:grid-cols-5 gap-10">
          {PROCESS.map((p, i) => (
            <RevealOnScroll key={p.n} delay={i * 0.08}>
              <div className="border-t border-walnut/20 pt-6 group hover:border-gold transition-colors duration-500">
                <span className="font-editorial italic text-4xl text-gold/70 group-hover:text-gold transition-colors duration-500">{p.n}</span>
                <h3 className="font-display text-xl text-charcoal mt-4 mb-3">{p.title}</h3>
                <p className="font-body text-xs text-walnut/70 leading-relaxed">{p.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-20">
          {["/assets/rugs/rug-05.jpg", "/assets/rugs/rug-06.jpg", "/assets/rugs/rug-11.jpg", "/assets/rugs/rug-12.jpg"].map((src, i) => (
            <RevealOnScroll key={src} delay={i * 0.08}>
              <div className="sweep zoom-slow overflow-hidden aspect-[3/4] bg-sand">
                <img src={src} alt="Craftsmanship detail" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-ivory py-28 md:py-36" data-testid="about-sustainability">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading dark index="03" label="Responsibility" title={["Luxury That", "Costs the Earth Nothing"]} />
            <RevealOnScroll delay={0.2}>
              <div className="space-y-8 mt-10">
                {[
                  { icon: Leaf, t: "Sustainable by Design", d: "Solar-powered ateliers, rainwater harvesting for dye-washing, and azo-free colour chemistry." },
                  { icon: Award, t: "International Standards", d: "Export-grade 27-point inspection, OEKO-conscious materials and full traceability on every order." },
                  { icon: Factory, t: "Fair Manufacturing", d: "Above-market wages, named artisan credits and zero child labour — audited, not promised." },
                ].map((s) => (
                  <div key={s.t} className="flex gap-6">
                    <s.icon size={24} strokeWidth={1} className="text-gold shrink-0 mt-1" />
                    <div>
                      <h3 className="font-display text-xl text-ivory mb-2">{s.t}</h3>
                      <p className="font-body text-sm text-ivory/60 leading-relaxed">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.15}>
            <div className="sweep zoom-slow overflow-hidden aspect-[4/5]">
              <img src="/assets/rugs/rug-10.jpg" alt="Sustainable materials" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

    </motion.main>
  );
}
