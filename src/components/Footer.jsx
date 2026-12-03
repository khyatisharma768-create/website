import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/api";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  const subscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setBusy(true);
    try {
      await subscribeNewsletter(email);
      toast.success("Welcome to the inner circle. Look out for our next collection.");
      setEmail("");
    } catch {
      toast.error("Could not subscribe right now. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <footer data-testid="site-footer" className="bg-charcoal text-ivory">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 pt-24 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-16 border-b border-ivory/10">
          <div className="lg:col-span-5">
            <img src="/assets/logo-emblem.png" alt="Weaves of Jaipur emblem" className="w-16 h-16 rounded-full border border-gold/40 object-cover mb-6" />
            <p className="font-display text-4xl md:text-5xl leading-tight">Weaves<br /><span className="italic text-gold">of Jaipur</span></p>
            <p className="font-body text-sm text-ivory/60 mt-6 max-w-sm leading-relaxed">
              Handcrafted rugs and premium blinds from the ateliers of Jaipur — gracing homes, hotels, villas and offices across the world.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-gold mb-6">Explore</p>
            <ul className="space-y-3">
              {[["/", "Home"], ["/about", "About"], ["/rugs", "Rugs"], ["/blinds", "Blinds"], ["/fabrics", "Fabrics"], ["/bath-mats", "Bath Mats"], ["/bedsheets", "Bedsheets"], ["/reviews", "Reviews"], ["/contact", "Contact"]].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} data-testid={`footer-link-${label.toLowerCase().replace(/\s+/g, "-")}`} className="font-body text-sm text-ivory/60 hover:text-gold transition-colors duration-300">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-gold mb-6">Contact</p>
            <ul className="space-y-3 font-body text-sm text-ivory/60">
              <li>Jaipur, Rajasthan, India</li>
              <li><a href="tel:7897238116" data-testid="footer-phone" className="hover:text-gold transition-colors">+91 78972 38116</a></li>
              <li><a href="mailto:weavesofjaipur@gmail.com" data-testid="footer-email" className="hover:text-gold transition-colors">weavesofjaipur@gmail.com</a></li>
              <li>Mon – Sat · 10:00 – 19:00 IST</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-gold mb-6">The Inner Circle</p>
            <p className="font-body text-sm text-ivory/60 mb-5 leading-relaxed">New collections, atelier stories and private previews — once a month, never more.</p>
            <form onSubmit={subscribe} className="flex border-b border-ivory/25 focus-within:border-gold transition-colors duration-300" data-testid="newsletter-form">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                data-testid="newsletter-email-input"
                className="bg-transparent flex-1 py-3 font-body text-sm text-ivory placeholder:text-ivory/35 outline-none"
              />
              <button type="submit" disabled={busy} data-testid="newsletter-submit-button" aria-label="Subscribe"
                      className="text-gold hover:translate-x-1 transition-transform duration-300 disabled:opacity-40">
                <ArrowRight size={18} strokeWidth={1} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-micro text-[10px] tracking-[0.3em] uppercase text-ivory/40" data-testid="footer-copyright">
            © {new Date().getFullYear()} Weaves of Jaipur · All rights reserved
          </p>
          <p className="font-editorial italic text-ivory/40 text-lg">Where heritage meets luxury living</p>
        </div>
      </div>
    </footer>
  );
}
