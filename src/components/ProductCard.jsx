import { Link } from "react-router-dom";
import { RevealOnScroll } from "@/components/Reveal";

export default function ProductCard({ product, onQuote, index = 0, to }) {
  const image = (
    <div className="sweep zoom-slow relative overflow-hidden bg-sand aspect-[4/5]">
      <img src={product.image} alt={product.name} loading="lazy"
           className="w-full h-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-charcoal/85 backdrop-blur-sm px-5 py-4 flex items-center justify-between">
        <span className="font-micro text-[10px] tracking-[0.3em] uppercase text-ivory/80">{product.category}</span>
        <button onClick={(e) => { e.preventDefault(); onQuote(product); }} data-testid={`product-quote-${product.id}`}
                className="font-micro text-[10px] tracking-[0.3em] uppercase text-gold hover:text-ivory transition-colors">
          Request Quote
        </button>
      </div>
    </div>
  );

  const title = (
    <h3 className="font-display text-2xl text-charcoal group-hover:text-walnut transition-colors duration-300">{product.name}</h3>
  );

  return (
    <RevealOnScroll delay={(index % 3) * 0.08}>
      <article className="group" data-testid={`product-card-${product.id}`}>
        {to ? <Link to={to} data-testid={`product-link-${product.id}`}>{image}</Link> : image}
        <div className="pt-5 flex items-start justify-between gap-4">
          <div>
            {to ? <Link to={to}>{title}</Link> : title}
            <p className="font-editorial italic text-walnut/80 text-base mt-1">{product.material}</p>
            <p className="font-body text-xs text-walnut/60 mt-2">{product.sizes.join(" · ")}</p>
          </div>
          <div className="flex gap-1.5 pt-2 shrink-0">
            {product.colors.map((c, i) => (
              <span key={i} className="w-3.5 h-3.5 rounded-full border border-walnut/25" style={{ backgroundColor: c }} title={c} />
            ))}
          </div>
        </div>
        <p className="font-body text-sm text-walnut/70 mt-2 leading-relaxed line-clamp-2">{product.description}</p>
      </article>
    </RevealOnScroll>
  );
}
