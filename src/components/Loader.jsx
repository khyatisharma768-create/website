import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      data-testid="loading-screen"
      className="fixed inset-0 z-[200] bg-ivory flex flex-col items-center justify-center"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0 }}
        animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-44 h-56 md:w-56 md:h-72"
      >
        <img src="/assets/logo-mark.png" alt="Weaves of Jaipur" className="w-full h-full object-contain" />
      </motion.div>
      <div className="mask-line mt-6">
        <motion.p
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-micro text-[11px] tracking-[0.5em] text-walnut uppercase"
        >
          Handcrafted in Jaipur
        </motion.p>
      </div>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 0.7, duration: 1.4, ease: "easeInOut" }}
        className="hairline w-40 mt-6 origin-left"
      />
    </motion.div>
  );
}
