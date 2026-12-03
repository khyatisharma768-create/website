import { useState } from "react";

export default function Avatar({ src, name, className = "w-12 h-12" }) {
  const [err, setErr] = useState(false);
  const initial = name?.charAt(0) || "W";
  if (err || !src) {
    return (
      <div className={`${className} rounded-full bg-sand border border-gold/40 flex items-center justify-center`}>
        <span className="font-display text-walnut text-lg">{initial}</span>
      </div>
    );
  }
  return (
    <img src={src} alt={name} loading="lazy" onError={() => setErr(true)}
         className={`${className} rounded-full object-cover border border-gold/40`} />
  );
}
