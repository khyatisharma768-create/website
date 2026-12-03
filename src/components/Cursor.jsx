import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const pos = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let hovering = false;
    let raf;

    const onMove = (e) => { pos.x = e.clientX; pos.y = e.clientY; };
    const onOver = (e) => {
      hovering = !!e.target.closest("a, button, input, textarea, select, [role='button'], [data-cursor]");
    };
    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%,-50%)`;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%,-50%) scale(${hovering ? 2.1 : 1})`;
        ringRef.current.style.borderColor = hovering ? "#C89B3C" : "rgba(90,61,43,0.5)";
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div ref={dotRef} data-testid="custom-cursor-dot" className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-gold z-[150] pointer-events-none" />
      <div ref={ringRef} className="fixed top-0 left-0 w-8 h-8 rounded-full border z-[150] pointer-events-none transition-[border-color] duration-300" style={{ borderColor: "rgba(90,61,43,0.5)" }} />
    </>
  );
}
