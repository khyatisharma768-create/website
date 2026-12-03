import Marquee from "react-fast-marquee";

const PHRASES = ["Handcrafted in Jaipur", "Hand-Knotted Heritage", "Worldwide Delivery", "Bespoke Commissions", "Premium Natural Materials", "International Quality"];

export default function EditorialMarquee({ dark = false }) {
  return (
    <div data-testid="editorial-marquee" className={`py-8 border-y ${dark ? "bg-charcoal border-ivory/10" : "bg-ivory border-walnut/10"}`}>
      <Marquee speed={28} gradient={false} pauseOnHover>
        {PHRASES.map((p, i) => (
          <span key={i} className="flex items-center">
            <span className={`font-editorial italic text-2xl md:text-3xl px-8 ${dark ? "text-ivory/80" : "text-walnut"}`}>{p}</span>
            <span className="w-1.5 h-1.5 rotate-45 bg-gold inline-block" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
