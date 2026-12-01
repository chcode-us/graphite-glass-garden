import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";

type Props = { children: ReactNode; className?: string; delay?: number };

export function Reveal({ children, className = "", delay = 0 }: Props) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} data-shown={shown} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
