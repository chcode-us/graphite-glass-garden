import { useEffect, useRef, type ReactNode } from "react";

/**
 * Tracks the pointer over the page and exposes it as --px/--py (-1..1) on the
 * returned element. No React state, so moving the mouse costs zero renders.
 */
export function useParallax<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", String((e.clientX / innerWidth) * 2 - 1));
        el.style.setProperty("--py", String((e.clientY / innerHeight) * 2 - 1));
      });
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", onMove);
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
