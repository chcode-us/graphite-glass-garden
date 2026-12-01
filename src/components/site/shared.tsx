import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export const TG = "https://t.me/vlaidst";
export const tgText = (t: string) => `${TG}?text=${encodeURIComponent(t)}`;

export function Logo() {
  return (
    <Link to="/" className="font-display text-2xl font-bold tracking-tighter">
      chcode<span className="text-lime drop-shadow-[0_0_1px_var(--ink)]">.</span>
    </Link>
  );
}

export function Header({ links }: { links: { href: string; label: string }[] }) {
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 flex w-[min(1180px,calc(100%-2rem))] items-center justify-between rounded-full border border-border bg-card/80 py-2 pl-6 pr-2 shadow-card backdrop-blur-xl">
      <Logo />
      <nav className="hidden gap-7 text-sm font-semibold text-muted-foreground md:flex">
        {links.map((l) =>
          l.href.startsWith("/") ? (
            <Link key={l.href} to={l.href} className="transition-colors hover:text-foreground">{l.label}</Link>
          ) : (
            <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">{l.label}</a>
          ),
        )}
      </nav>
      <Pill href={TG}>Связаться</Pill>
    </header>
  );
}

export function Pill({ href, children, variant = "ink" }: { href: string; children: ReactNode; variant?: "ink" | "lime" | "ghost" }) {
  const styles = {
    ink: "bg-ink text-ink-foreground hover:bg-ink-soft",
    lime: "bg-gradient-lime text-ink shadow-lime hover:brightness-105",
    ghost: "border border-border bg-card text-foreground hover:bg-secondary",
  }[variant];
  const ext = href.startsWith("http");
  return (
    <a href={href} target={ext ? "_blank" : undefined} rel={ext ? "noreferrer" : undefined}
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all ${styles}`}>
      {children}
      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export function SectionTitle({ n, title, accent, text }: { n: string; title: string; accent: string; text?: string }) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1fr_minmax(0,380px)] md:items-end">
      <div>
        <p className="eyebrow mb-4 text-muted-foreground">{n}</p>
        <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">
          {title} <span className="text-muted-foreground">{accent}</span>
        </h2>
      </div>
      {text && <p className="text-muted-foreground">{text}</p>}
    </div>
  );
}

const TARGET = new Date("2026-12-12T23:59:00+04:00").getTime();

export function NewYear() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const left = now === null ? null : Math.max(0, TARGET - now);
  const open = left === 0;
  const parts = left === null ? null : [
    [Math.floor(left / 864e5), "дней"],
    [Math.floor(left / 36e5) % 24, "часов"],
    [Math.floor(left / 6e4) % 60, "минут"],
    [Math.floor(left / 1e3) % 60, "секунд"],
  ] as const;

  return (
    <section className="mx-auto w-[min(1180px,calc(100%-2rem))] py-10">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-ink p-8 text-ink-foreground md:p-14">
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-lime/20 blur-3xl" />
        {!open ? (
          <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="eyebrow mb-4 text-lime">chcode / new year event</p>
              <h2 className="text-4xl font-bold leading-none md:text-6xl">До поздравления осталось</h2>
              <p className="mt-5 max-w-sm text-ink-muted">Общее новогоднее поздравление от chcode. откроется для всех посетителей одновременно.</p>
              <p className="eyebrow mt-6 text-ink-muted">12 декабря 2026 · 23:59 · Самара (UTC+4)</p>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {(parts ?? [["--", "дней"], ["--", "часов"], ["--", "минут"], ["--", "секунд"]]).map(([v, l]) => (
                <div key={l} className="rounded-2xl border border-ink-line bg-ink-soft/60 p-4 text-center">
                  <div className="font-display text-3xl font-bold tabular-nums md:text-5xl">{typeof v === "number" ? String(v).padStart(2, "0") : v}</div>
                  <div className="eyebrow mt-1 text-[0.6rem] text-ink-muted">{l}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4 text-lime">chcode / birthday & new year edition 2027</p>
            <h2 className="text-4xl font-bold leading-none md:text-6xl">С наступающим 2027-м и моим днём рождения!</h2>
            <div className="mt-10 space-y-5 whitespace-pre-line text-left text-ink-muted md:text-lg">{POEM}</div>
            <p className="mt-10 font-display text-xl">Без лишних иллюзий,<br /><span className="text-lime">chcode.</span></p>
          </div>
        )}
      </div>
    </section>
  );
}

const POEM = `Я бы оставил уходящему году одно безупречное слово,
Простив декабрю его глянцевый, слегка бутафорский уют.
Качается ель в окне, и в этом постмодерне всё нелепо и ново,
Где за каждой улыбкой прячется тихий прощальный салют.

Вместо взгляда в глаза — лишь эхо чужого, далёкого голоса,
Между мечтой и реальностью — тысячи километров и часовых поясов.
Мы — две непересекающиеся прямые, два разных полюса,
Где тишина оказалась весомее самых красивых и честных слов.

Блистает прима в софитах чужого, выверенного кадра,
Между дублями поправляя свой безукоризненный грим.
Я ж строю героя на сцене ночного, пустого театра,
Разбивая текст точками, что тают в эфире, как дым.

Пускай не сейчас, не со мной и не здесь сбываются эти сюжеты,
Кончается день, и внутри вопреки календарю дичает апрель.
Я в раскраске для взрослых ищу очертания нового света,
Без драмы прикрыв за собой несостоявшуюся дверь.

Я знаю: время бесценно, но я прошу у вечности секунду —
Расставить акценты, где выбор остался за гранью чужих «да» и «нет».
Ветер унёс по небу нашу хрупкую прелюдию,
Но осталась эта песня как главный и честный ответ.

Пусть в двадцать седьмом вам не придётся играть чужие роли,
Пусть рядом будут те, с кем совпадёт дыхание и ритм.
Желаю вам озарений без фальши, без грима и боли —
Спасибо, что вы здесь. С Новым годом. Продолжаем творить.`;

export function Footer() {
  return (
    <footer className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-wrap items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-foreground">
      <Logo />
      <span className="eyebrow">© 2026 chcode. · Самара</span>
      <a href={TG} target="_blank" rel="noreferrer" className="font-semibold hover:text-foreground">@vlaidst ↗</a>
    </footer>
  );
}
