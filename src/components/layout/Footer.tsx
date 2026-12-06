import { Logo } from "./Logo";
import { GITHUB, TG } from "@/lib/links";
import { GithubIcon, TelegramIcon } from "@/components/ui-kit/BrandIcons";

export function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-wrap items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground">
      <Logo />
      <span className="eyebrow">© 2026 chcode. · Самара</span>
      <div className="flex items-center gap-2">
        <a href={TG} target="_blank" rel="noreferrer" aria-label="Telegram" className="tap relative glass grid size-10 place-items-center rounded-full hover:text-lime"><TelegramIcon className="size-4" /></a>
        <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="tap relative glass grid size-10 place-items-center rounded-full hover:text-lime"><GithubIcon className="size-4" /></a>
      </div>
    </footer>
  );
}
