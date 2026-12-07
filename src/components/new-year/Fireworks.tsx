import { useEffect } from "react";
import { useInView } from "@/hooks/use-in-view";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; hue: number };

// Lightweight canvas salute. Runs only while visible, skips for reduced motion,
// and caps particles so phones stay smooth.
export function Fireworks() {
  const [ref, active] = useInView<HTMLCanvasElement>({ once: false, threshold: 0 });

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !active || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = Math.min(devicePixelRatio, 1.5);
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };
    resize();
    addEventListener("resize", resize);

    const sparks: Spark[] = [];
    const maxSparks = innerWidth < 640 ? 260 : 600;
    let frame = 0;
    let tick = 0;

    const burst = () => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.1 + Math.random() * 0.4);
      const hue = 85 + Math.random() * 40; // lime → green, stays on palette
      for (let i = 0; i < 70 && sparks.length < maxSparks; i++) {
        const a = (Math.PI * 2 * i) / 70;
        const speed = (1.5 + Math.random() * 3) * dpr;
        sparks.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 1, hue });
      }
    };

    const loop = () => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "lighter";
      if (tick++ % 45 === 0) burst();
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]!;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04 * dpr;
        s.vx *= 0.985;
        s.life -= 0.012;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `hsla(${s.hue}, 90%, ${55 + s.life * 25}%, ${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, [active, ref]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-svh w-full" />;
}
