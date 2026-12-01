import { useEffect, useRef, useState } from "react";

export function useInView<T extends Element>({ once = true, threshold = 0.12 } = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      const visible = !!entry?.isIntersecting;
      setInView(visible);
      if (visible && once) io.disconnect();
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [once, threshold]);
  return [ref, inView] as const;
}
