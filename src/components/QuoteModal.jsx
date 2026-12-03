import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { sendEnquiry } from "@/api";

export default function QuoteModal({ product, open, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) setForm((f) => ({ ...f, message: product ? `I would like a quote for the ${product.name} (${product.category}).` : "" }));
  }, [open, product]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await sendEnquiry({ ...form, kind: "quote", product: product ? `${product.name} — ${product.category}` : "" });
      toast.success("Your request has been received. Our atelier will write to you within 24 hours.");
      onClose();
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      toast.error("Something went wrong. Please try again or call us directly.");
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full bg-white border border-walnut/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-walnut/40 outline-none focus:border-gold transition-colors duration-300 rounded-none";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="quote-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[160] bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="bg-sand w-full max-w-lg p-8 md:p-10 relative"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <button onClick={onClose} data-testid="quote-modal-close" aria-label="Close"
                    className="absolute top-5 right-5 text-walnut hover:text-gold transition-colors">
              <X size={20} strokeWidth={1} />
            </button>
            <p className="font-micro text-[10px] tracking-[0.45em] uppercase text-gold mb-3">Request a Quote</p>
            <h3 className="font-display text-3xl text-charcoal mb-1">{product?.name || "Bespoke Commission"}</h3>
            <p className="font-editorial italic text-walnut text-lg mb-7">{product?.material}</p>
            <form onSubmit={submit} className="space-y-4" data-testid="quote-form">
              <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} data-testid="quote-name-input" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} data-testid="quote-email-input" />
                <input placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={field} data-testid="quote-phone-input" />
              </div>
              <textarea required rows={4} placeholder="Tell us about your space, sizes and timeline" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${field} resize-none`} data-testid="quote-message-input" />
              <button type="submit" disabled={busy} data-testid="quote-submit-button"
                      className="w-full bg-charcoal text-ivory font-micro text-[11px] tracking-[0.35em] uppercase py-4 hover:bg-gold transition-colors duration-500 disabled:opacity-50">
                {busy ? "Sending…" : "Send Request"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
