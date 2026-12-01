import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { isExternal } from "@/lib/links";

const variants = {
  ink: "glass text-ink-foreground hover:bg-ink-soft",
  lime: "bg-gradient-lime text-background shadow-lime hover:brightness-105",
  ghost: "glass text-foreground hover:bg-secondary",
};

type Props = { href: string; children: ReactNode; variant?: keyof typeof variants };

export function Pill({ href, children, variant = "ink" }: Props) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className={`tap group relative inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all ${variants[variant]}`}
    >
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
