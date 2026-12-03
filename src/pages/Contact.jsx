import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { MaskedOnScroll, RevealOnScroll } from "@/components/Reveal";
import { sendEnquiry } from "@/api";

const field = "w-full bg-white border border-walnut/20 px-4 py-3.5 font-body text-sm text-charcoal placeholder:text-walnut/40 outline-none focus:border-gold transition-colors duration-300 rounded-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "General Enquiry", message: "" });
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await sendEnquiry({ name: form.name, email: form.email, phone: form.phone, kind: "contact", product: form.subject, message: form.message });
      toast.success("Thank you. Our team will reach out within 24 hours.");
      setForm({ name: "", email: "", phone: "", subject: "General Enquiry", message: "" });
    } catch {
      toast.error("Could not send right now — please call or email us directly.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <section className="pt-40 pb-16 md:pt-52 md:pb-20 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="contact-header">
        <p className="font-micro text-[10px] tracking-[0.5em] uppercase text-gold mb-6">Contact Us</p>
        <MaskedOnScroll
          lines={["Let's Craft Something", "Beautiful Together"]}
          className="font-display text-charcoal text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight"
        />
      </section>

      <section className="pb-28 max-w-[1500px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14">
        <RevealOnScroll className="lg:col-span-7">
          <div className="bg-sand/60 p-8 md:p-12" data-testid="contact-form-card">
            <p className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold mb-2">Quick Enquiry</p>
            <h2 className="font-display text-3xl text-charcoal mb-8">Write to the Atelier</h2>
            <form onSubmit={submit} className="space-y-5" data-testid="contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} data-testid="contact-name-input" />
                <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} data-testid="contact-email-input" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} data-testid="contact-phone-input" />
                <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field} data-testid="contact-subject-select">
                  <option>General Enquiry</option>
                  <option>Rugs & Carpets</option>
                  <option>Blinds</option>
                  <option>Custom / Bespoke Commission</option>
                  <option>Trade & Hospitality</option>
                  <option>International Shipping</option>
                </select>
              </div>
              <textarea required rows={5} placeholder="Tell us about your space, sizes, timeline and city" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} data-testid="contact-message-input" />
              <button type="submit" disabled={busy} data-testid="contact-submit-button"
                      className="group bg-charcoal text-ivory font-micro text-[11px] tracking-[0.35em] uppercase px-10 py-4 flex items-center gap-3 hover:bg-gold hover:text-charcoal transition-colors duration-500 disabled:opacity-50">
                {busy ? "Sending…" : "Send Enquiry"}
                <ArrowRight size={14} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15} className="lg:col-span-5">
          <div className="space-y-10">
            <div>
              <p className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold mb-6">The Atelier</p>
              <h3 className="font-display text-3xl text-charcoal">Weaves of Jaipur</h3>
              <p className="font-editorial italic text-walnut text-lg mt-1">Jaipur, Rajasthan, India</p>
            </div>
            <ul className="space-y-6">
              <li className="flex items-center gap-5">
                <span className="w-11 h-11 border border-walnut/20 flex items-center justify-center text-gold"><Phone size={17} strokeWidth={1} /></span>
                <div>
                  <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/50">Phone</p>
                  <a href="tel:7897238116" data-testid="contact-phone-link" className="font-body text-base text-charcoal hover:text-gold transition-colors">+91 78972 38116</a>
                </div>
              </li>
              <li className="flex items-center gap-5">
                <span className="w-11 h-11 border border-walnut/20 flex items-center justify-center text-gold"><Mail size={17} strokeWidth={1} /></span>
                <div>
                  <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/50">Email</p>
                  <a href="mailto:weavesofjaipur@gmail.com" data-testid="contact-email-link" className="font-body text-base text-charcoal hover:text-gold transition-colors">weavesofjaipur@gmail.com</a>
                </div>
              </li>
              <li className="flex items-center gap-5">
                <span className="w-11 h-11 border border-walnut/20 flex items-center justify-center text-gold"><Clock size={17} strokeWidth={1} /></span>
                <div>
                  <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/50">Business Hours</p>
                  <p className="font-body text-base text-charcoal" data-testid="contact-hours">Mon – Sat · 10:00 – 19:00 IST</p>
                </div>
              </li>
              <li className="flex items-center gap-5">
                <span className="w-11 h-11 border border-walnut/20 flex items-center justify-center text-gold"><MapPin size={17} strokeWidth={1} /></span>
                <div>
                  <p className="font-micro text-[9px] tracking-[0.35em] uppercase text-walnut/50">Showroom</p>
                  <p className="font-body text-base text-charcoal">Jaipur, Rajasthan · By appointment</p>
                </div>
              </li>
            </ul>
          </div>
        </RevealOnScroll>
      </section>

      <section className="pb-28 max-w-[1500px] mx-auto px-6 md:px-10" data-testid="contact-map">
        <RevealOnScroll>
          <a href="https://maps.google.com/?q=Jaipur,Rajasthan,India" target="_blank" rel="noreferrer" data-testid="map-placeholder-link"
             className="group relative block h-[380px] bg-sand overflow-hidden">
            <div className="absolute inset-0 opacity-40"
                 style={{ backgroundImage: "linear-gradient(rgba(90,61,43,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(90,61,43,0.15) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="relative">
                <span className="absolute -inset-4 rounded-full bg-gold/20 animate-ping" />
                <MapPin size={36} strokeWidth={1} className="text-gold relative" />
              </span>
              <p className="font-display text-3xl text-charcoal mt-6">Jaipur, Rajasthan</p>
              <p className="font-micro text-[10px] tracking-[0.4em] uppercase text-walnut/60 mt-2 group-hover:text-gold transition-colors">Open in Google Maps</p>
            </div>
          </a>
        </RevealOnScroll>
      </section>
    </motion.main>
  );
}
