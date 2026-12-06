import { Bot, Code2 } from "lucide-react";
import { Pill } from "@/components/ui-kit/Pill";
import { Floater, useParallax } from "@/components/ui-kit/Parallax";
import { GITHUB, TG } from "@/lib/links";
import { GithubIcon, TelegramIcon } from "@/components/ui-kit/BrandIcons";
import { container } from "@/components/ui-kit/styles";

export function Hero() {
  const parallaxRef = useParallax<HTMLElement>();

  return (
    <section ref={parallaxRef} className={`${container} relative flex min-h-[88vh] flex-col items-center justify-center py-24 text-center`}>
      <Floater depth={-30} className="left-0 top-16 hidden sm:block" dur={7}>
        <div className="relative glass grid size-24 place-items-center rounded-3xl"><Code2 className="size-10 text-lime" /></div>
      </Floater>
      <Floater depth={40} className="right-2 top-0 md:top-24" dur={5}>
        <div className="relative glass rounded-2xl px-4 py-3 text-left">
          <p className="eyebrow text-muted-foreground">bot.status</p>
          <p className="font-mono text-sm text-lime">● online</p>
        </div>
      </Floater>
      <Floater depth={-50} className="bottom-16 left-4 md:left-16" dur={8}>
        <div className="size-20 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--lime),var(--indigo)_60%,transparent_75%)] opacity-80 shadow-lime md:size-28" />
      </Floater>
      <Floater depth={25} className="bottom-24 right-0 hidden sm:block" dur={6}>
        <div className="relative glass flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm"><Bot className="size-4 text-lime" /> aiogram 3</div>
      </Floater>
      <Floater depth={-35} className="left-1/4 top-4 hidden md:block" dur={6.5}>
        <a href={TG} target="_blank" rel="noreferrer" aria-label="Telegram" className="relative glass grid size-16 place-items-center rounded-2xl"><TelegramIcon className="size-7 text-lime" /></a>
      </Floater>
      <Floater depth={45} className="bottom-6 right-1/4 hidden md:block" dur={7.5}>
        <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub" className="relative glass grid size-14 place-items-center rounded-2xl"><GithubIcon className="size-6 text-lime" /></a>
      </Floater>
      <Floater depth={60} className="right-1/4 top-6 hidden md:block" dur={9}>
        <div className="relative glass rounded-xl px-3 py-2 font-display text-xl font-bold">Py</div>
      </Floater>

      <p className="eyebrow animate-rise relative glass mb-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-muted-foreground">
        <span className="size-2 rounded-full bg-lime shadow-lime" /> Independent creator · 2027
      </p>
      <h1 className="animate-rise text-[clamp(3.5rem,10vw,8.5rem)] font-bold leading-[0.88] [animation-delay:100ms]">
        Ideas into<br /><span className="text-gradient">reality.</span>
      </h1>
      <p className="animate-rise mt-8 max-w-xl text-lg text-muted-foreground [animation-delay:200ms]">
        Я Егор — <span className="text-foreground">chcode</span>. Делаю Telegram-ботов, парсеры, автоматизацию бизнес-процессов для Авито и чатов, сайты и настраиваю серверы.
      </p>
      <div className="animate-rise mt-10 flex flex-wrap justify-center gap-3 [animation-delay:300ms]">
        <Pill href={TG} variant="lime">Написать в Telegram</Pill>
        <Pill href="#projects" variant="ghost">Смотреть проекты</Pill>
      </div>
    </section>
  );
}
