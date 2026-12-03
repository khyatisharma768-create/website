import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export function MaskedLines({ lines, className = "", lineClassName = "", delay = 0, as: Tag = "h1" }) {
  const MotionTag = motion[Tag] || motion.div;
  return (
    <MotionTag className={className} initial="hidden" animate="show" aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className={`block ${Array.isArray(lineClassName) ? lineClassName[i] || "" : lineClassName}`}
            variants={{ hidden: { y: "115%" }, show: { y: 0 } }}
            transition={{ duration: 1, ease: EASE, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export function RevealOnScroll({ children, className = "", delay = 0, y = 48 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function MaskedOnScroll({ lines, className = "", lineClassName = "", delay = 0 }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className={`block ${Array.isArray(lineClassName) ? lineClassName[i] || "" : lineClassName}`}
            variants={{ hidden: { y: "115%" }, show: { y: 0 } }}
            transition={{ duration: 0.95, ease: EASE, delay: delay + i * 0.11 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.div>
  );
}
