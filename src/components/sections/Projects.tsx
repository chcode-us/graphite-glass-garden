import { Link } from "@tanstack/react-router";
import { SectionTitle } from "@/components/ui-kit/SectionTitle";
import { Reveal } from "@/components/ui-kit/Reveal";
import { trackSpotlight } from "@/lib/spotlight";
import { card, container } from "@/components/ui-kit/styles";

export function Projects() {
  return (
    <section id="projects" className={`${container} py-24`}>
      <Reveal><SectionTitle n="03 / Selected work" title="Made to" accent="matter." text="Идеи, над которыми я работаю. От цифровых продуктов и автоматизации до визуальных экспериментов." /></Reveal>
      <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <article onMouseMove={trackSpotlight} className={`${card} flex h-full flex-col p-8`}>
            <p className="eyebrow text-muted-foreground">01 — Product development</p>
            <div className="my-8 flex flex-1 items-center justify-center">
              <div className="relative glass w-full max-w-xs animate-float rounded-3xl p-5">
                <div className="flex items-center justify-between"><span className="font-display font-bold">c. csanaks</span><span className="text-muted-foreground">•••</span></div>
                <div className="mt-4 rounded-2xl bg-secondary p-3 text-sm">Привет! Добро пожаловать в Csanaks.</div>
                <div className="mt-2 rounded-2xl bg-secondary p-3 text-sm">Будущее общения начинается здесь.</div>
                <div className="ml-auto mt-2 w-fit rounded-2xl bg-gradient-lime px-3 py-2 text-sm font-semibold text-background">Звучит интересно ✳</div>
              </div>
            </div>
            <h3 className="text-4xl font-bold">Csanaks.</h3>
            <p className="mt-2 text-muted-foreground">Концепция собственного мессенджера: личные сообщения, группы, каналы, реакции и современная система общения.</p>
            <div className="mt-5 flex gap-2">{["Web", "Realtime", "UI / UX"].map((x) => <span key={x} className="eyebrow rounded-full bg-secondary px-3 py-1.5">{x}</span>)}</div>
          </article>
        </Reveal>
        <Reveal delay={80} className="md:col-span-2">
          <article onMouseMove={trackSpotlight} className={`${card} h-full p-8`}>
            <p className="eyebrow text-muted-foreground">02 — Automation</p>
            <div className="my-5 flex flex-wrap gap-2 font-mono text-xs">
              {["↳ New request", "⌘ Process data", "✳ Smart action", "✓ Done"].map((s, i) => <span key={s} className={`rounded-full px-3 py-1.5 ${i === 3 ? "bg-gradient-lime text-background" : "bg-secondary"}`}>{s}</span>)}
            </div>
            <h3 className="text-3xl font-bold">Telegram Bots.</h3>
            <p className="mt-2 text-muted-foreground">Боты, игровые механики, автоматизация процессов и системы управления. Инструменты, которые упрощают повседневные задачи.</p>
          </article>
        </Reveal>
        <Reveal delay={160}>
          <article onMouseMove={trackSpotlight} className={`${card} h-full p-7`}>
            <p className="eyebrow text-muted-foreground">03 — Creative dev</p>
            <div className="my-4 font-display text-5xl font-bold">web<span className="text-lime">.</span></div>
            <h3 className="text-2xl font-bold">Web experiments.</h3>
            <p className="mt-2 text-sm text-muted-foreground">Интерфейсы, сайты и визуальные концепции.</p>
          </article>
        </Reveal>
        <Reveal delay={240}>
          <Link to="/telegram-accounts" onMouseMove={trackSpotlight} className={`${card} flex h-full flex-col p-7`}>
            <p className="eyebrow text-muted-foreground">04 — Marketplace</p>
            <div className="my-4 font-display text-5xl font-bold">tg<span className="text-lime">.</span></div>
            <h3 className="text-2xl font-bold">Telegram accounts ↗</h3>
            <p className="mt-2 text-sm text-muted-foreground">Каталог и подбор аккаунтов.</p>
          </Link>
        </Reveal>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">Проекты представлены как направления и концепции разработки. Не все функции являются готовыми публичными релизами.</p>
    </section>
  );
}
