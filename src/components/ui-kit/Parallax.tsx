import { useEffect, useRef, type ReactNode } from "react";

/**
 * Tracks the pointer over the element and exposes it as --px/--py (-1..1) on the
 * returned element. No React state, so moving the mouse costs zero renders.
 */
export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (frame) return;

      frame = requestAnimationFrame(() => {
        frame = 0;
        el.style.setProperty("--px", String((x / innerWidth) * 2 - 1));
        el.style.setProperty("--py", String((y / innerHeight) * 2 - 1));
      });
    };
    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);
  return ref;
}

type FloaterProps = { depth: number; className: string; children: ReactNode; dur?: number };

/** Levitating object; `depth` is how many px it drifts with the pointer. */
export function Floater({ depth, className, children, dur = 6 }: FloaterProps) {
  return (
    <div
      aria-hidden
      className={`parallax pointer-events-none absolute ${className}`}
      style={{ "--depth": `${depth}px` } as React.CSSProperties}
    >
      <div className="animate-float" style={{ animationDuration: `${dur}s` }}>{children}</div>
    </div>
  );
}
