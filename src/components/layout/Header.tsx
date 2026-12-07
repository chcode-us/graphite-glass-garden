import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Pill } from "@/components/ui-kit/Pill";
import { TG } from "@/lib/links";

type NavLink = { href: string; label: string };

export function Header({ links }: { links: NavLink[] }) {
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 flex w-[min(1180px,calc(100%-2rem))] items-center justify-between rounded-full glass glass-header py-2 pl-6 pr-2">
      <Logo />
      <nav className="hidden gap-7 text-sm font-semibold text-muted-foreground md:flex">
        {links.map(({ href, label }) =>
          href.startsWith("/") ? (
            <Link key={href} to={href} className="transition-colors hover:text-foreground">{label}</Link>
          ) : (
            <a key={href} href={href} className="transition-colors hover:text-foreground">{label}</a>
          ),
        )}
      </nav>
      <Pill href={TG}>Связаться</Pill>
    </header>
  );
}
