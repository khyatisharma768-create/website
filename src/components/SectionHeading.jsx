import { MaskedOnScroll } from "@/components/Reveal";

export default function SectionHeading({ index, label, title, align = "left", dark = false }) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div className={`${align === "center" ? "text-center" : ""}`} data-testid={`section-heading-${label?.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className={`flex items-center gap-4 mb-6 ${align === "center" ? "justify-center" : ""}`}>
        {index && <span className="font-editorial italic text-gold text-xl">{index}</span>}
        <span className="hairline w-12" />
        <span className={`font-micro text-[10px] tracking-[0.45em] uppercase ${dark ? "text-gold" : "text-gold"}`}>{label}</span>
      </div>
      <MaskedOnScroll
        lines={lines}
        className={`font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight ${dark ? "text-ivory" : "text-charcoal"}`}
      />
    </div>
  );
}
