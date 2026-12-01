import { Logo } from "./Logo";
import { TG } from "@/lib/links";

export function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-wrap items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground">
      <Logo />
      <span className="eyebrow">© 2026 chcode. · Самара</span>
      <a href={TG} target="_blank" rel="noreferrer" className="font-semibold hover:text-foreground">@vlaidst ↗</a>
    </footer>
  );
}
