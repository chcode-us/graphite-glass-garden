import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";

/** Fades children in when scrolled into view. */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && (setShown(true), io.disconnect()), { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} data-shown={shown} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>{children}</div>;
}

/** Sets --mx/--my on the hovered element for the spotlight utility. */
export const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Pointer position normalised to -1..1, for parallax. */
export function usePointer() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setP({ x: e.clientX / innerWidth * 2 - 1, y: e.clientY / innerHeight * 2 - 1 }));
    };
    addEventListener("pointermove", on);
    return () => removeEventListener("pointermove", on);
  }, []);
  return p;
}

/** A levitating glass object that drifts with the pointer. */
export function Floater({ p, depth, className, children, dur = 6 }: { p: { x: number; y: number }; depth: number; className: string; children: ReactNode; dur?: number }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ transform: `translate3d(${p.x * depth}px, ${p.y * depth}px, 0)`, transition: "transform .4s ease-out" }}>
      <div className="animate-float" style={{ animationDuration: `${dur}s` }}>{children}</div>
    </div>
  );
}

/** Soft glowing background blobs, fixed behind the page. */
export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-blob absolute -left-40 top-0 size-[38rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="animate-blob absolute -right-40 top-1/3 size-[34rem] rounded-full bg-indigo/20 blur-[120px] [animation-delay:-5s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 size-[30rem] rounded-full bg-violet/10 blur-[120px] [animation-delay:-10s]" />
      <div className="grain absolute inset-0 opacity-40" />
    </div>
  );
}
