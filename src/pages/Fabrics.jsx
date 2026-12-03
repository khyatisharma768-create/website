import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLines, RevealOnScroll } from "@/components/Reveal";

const WA_URL = "https://wa.me/917897238116?text=" + encodeURIComponent("Hello Weaves of Jaipur, please notify me when the Fabric Library launches.");

export default function Fabrics() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal" data-testid="fabrics-coming-soon">
        <motion.img
          src="/assets/fabrics/majestica-a.jpg"
          alt="Majestica Greek-key jacquard fabric"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/40" />

        <div className="relative z-10 max-w-[1500px] mx-auto px-6 md:px-10 w-full py-40">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-micro text-[11px] tracking-[0.55em] uppercase text-gold mb-8"
            data-testid="fabrics-label"
          >
            The Fabric Library
          </motion.p>
          <MaskedLines
            as="h1"
            delay={0.5}
            lines={["Coming", "Soon"]}
            className="font-display text-ivory text-6xl sm:text-7xl lg:text-9xl leading-[1.0] tracking-tight"
            lineClassName={["", "text-gold italic"]}
          />
          <RevealOnScroll delay={0.2}>
            <p className="font-body text-ivory/80 text-base md:text-lg max-w-xl mt-8 leading-relaxed" data-testid="fabrics-coming-copy">
              Jacquards, embroideries, dimouts and sheers — our fabric library is being woven into the site. Until then, our atelier is one message away.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <a href={WA_URL} target="_blank" rel="noreferrer" data-testid="fabrics-notify-whatsapp"
                 className="group bg-gold text-charcoal font-micro text-[11px] tracking-[0.35em] uppercase px-9 py-4 flex items-center gap-3 hover:bg-ivory transition-colors duration-500">
                Notify Me on WhatsApp <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <Link to="/rugs" data-testid="fabrics-explore-rugs"
                    className="group border border-ivory/50 text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-9 py-4 flex items-center gap-3 hover:border-gold hover:text-gold transition-colors duration-500">
                Explore Rugs <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
            <p className="font-editorial italic text-ivory/50 text-lg mt-14">Celine · Majestica · Sonata · Luxury Dimout · Sophia Sheers</p>
          </RevealOnScroll>
        </div>
      </section>
    </motion.main>
  );
}
