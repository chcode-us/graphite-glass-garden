import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Info } from "lucide-react";
import { Footer, Header, NewYear, Pill, SectionTitle, TG, tgText } from "@/components/site/shared";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "chcode. — Digital Creator & Developer" },
      { name: "description", content: "Егор — разработчик на C++ и Python. Telegram-боты, веб-интерфейсы и цифровые продукты." },
      { property: "og:title", content: "chcode. — Ideas into reality" },
      { property: "og:description", content: "Проекты, навыки и контакты Егора — разработчика C++, Python и веб-интерфейсов." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const W = "mx-auto w-[min(1180px,calc(100%-2rem))]";

const projects = [
  { n: "01 — Product development", t: "Csanaks.", d: "Концепция собственного мессенджера: личные сообщения, группы, каналы, реакции и современная система общения.", tags: ["Web", "Realtime", "UI / UX"], big: true },
  { n: "02 — Automation", t: "Telegram Bots.", d: "Боты, игровые механики, автоматизация процессов и системы управления.", tags: ["Python", "Aiogram", "SQLite"] },
  { n: "03 — Creative development", t: "Web experiments.", d: "Веб-интерфейсы, сайты и визуальные концепции с вниманием к деталям и типографике.", tags: ["Frontend", "Motion", "UI / UX"] },
];

const tools = [["Py", "Python", "Backend & bots"], ["JS", "JavaScript", "Web development"], ["⌘", "HTML / CSS", "Frontend"], ["✳", "UI / UX", "Design thinking"]];

const lab = [
  { k: "01 / Engineering", t: "Код, который решает задачи.", d: "Разработка логики, инструментов и систем. Внимание к архитектуре, качеству реализации и результату.", cta: "Мои компетенции", href: "#skills", art: "</>" },
  { k: "02 / Digital products", t: "Цифровой опыт с характером.", d: "Сайты, интерфейсы и продуктовые концепции, в которых визуальная система работает вместе с функциональностью.", cta: "Посмотреть проекты", href: "#projects", art: "web." },
  { k: "03 / Automation", t: "Меньше рутины. Больше возможностей.", d: "Telegram-боты, автоматизация процессов и цифровые инструменты, которые экономят время.", cta: "Обсудить задачу", href: TG, art: "bot" },
];

const skills = [
  ["01", "C++", "Профессиональный уровень", "C++ Development", "Системное программирование, логика приложений и работа с производительным кодом.", ["OOP", "Algorithms", "Systems"]],
  ["02", "Py", "Профессиональный уровень", "Python Development", "Автоматизация, backend-логика, Telegram-боты и интеграция сервисов.", ["Automation", "Backend", "Bots"]],
  ["03", "WEB", "Digital craft", "Web & UI", "Современные интерфейсы, адаптивная вёрстка и визуальные системы.", ["HTML", "CSS", "JavaScript"]],
  ["04", "✳", "Product thinking", "Digital automation", "Проектирование сценариев, ботов и инструментов для повседневных задач.", ["Telegram", "Logic", "Integrations"]],
] as const;

const accountCats = [
  { i: "✳", t: "Личные аккаунты", s: "Наличие по запросу", d: "Подбор вариантов с характеристиками и условиями передачи после уточнения запроса.", cta: "Узнать подробнее", msg: "Здравствуйте! Хочу узнать о личных Telegram-аккаунтах." },
  { i: "@", t: "Аккаунты под задачу", s: "Под задачу", d: "Обсудим назначение, нужные параметры и доступные варианты до покупки.", cta: "Подобрать аккаунт", msg: "Здравствуйте! Хочу подобрать Telegram-аккаунт под задачу." },
  { i: "✧", t: "Оптовые предложения", s: "По согласованию", d: "Если нужен объём, напишите количество и желаемые параметры — обсудим доступность.", cta: "Запросить условия", msg: "Здравствуйте! Интересуют оптовые предложения по Telegram-аккаунтам." },
];

const certs = [
  ["Document / 01", "Госуслуги & hh.ru", "Профили и документы", "Профили на Госуслугах и hh.ru"],
  ["Skill validation / 02", "C++", "Programming / Engineering", "C++ — профессиональный уровень"],
  ["Skill validation / 03", "Python", "Automation / Backend", "Python — профессиональный уровень"],
];

function Index() {
  const [slide, setSlide] = useState(0);
  const cur = lab[slide]!;
  return (
    <div className="min-h-screen">
      <Header links={[{ href: "#projects", label: "Проекты" }, { href: "/telegram-accounts", label: "Аккаунты" }, { href: "#skills", label: "Навыки" }, { href: "#certs", label: "Сертификаты" }]} />

      {/* Hero */}
      <section className={`${W} grid gap-10 pb-16 pt-20 md:grid-cols-[1.3fr_1fr] md:items-center md:pt-28`}>
        <div className="animate-rise">
          <p className="eyebrow mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-muted-foreground">
            <span className="size-2 rounded-full bg-lime ring-4 ring-lime/30" /> Independent creator · 2027
          </p>
          <h1 className="text-[clamp(4rem,11vw,9.5rem)] font-bold leading-[0.85]">
            Ideas<br />into <span className="relative inline-block"><span className="relative z-10">reality.</span><span className="absolute inset-x-0 bottom-[0.08em] -z-0 h-[0.32em] rounded-full bg-lime" /></span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">Я Егор. Создаю цифровые продукты, экспериментирую с технологиями и превращаю идеи в работающие проекты.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href="#projects">Смотреть проекты</Pill>
            <Pill href="#about" variant="ghost">Познакомиться</Pill>
          </div>
        </div>
        <div className="relative animate-rise [animation-delay:150ms]">
          <div className="animate-float relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-gradient-ink p-8 text-ink-foreground shadow-card">
            <div className="absolute -bottom-24 -right-24 size-80 rounded-full bg-lime/25 blur-3xl" />
            <div className="flex justify-between eyebrow text-ink-muted"><span>Creative mode</span><span className="text-lime">● Active</span></div>
            <div className="absolute inset-0 grid place-items-center whitespace-nowrap font-display text-[8rem] font-bold tracking-tighter"><span>ch<span className="text-lime">.</span></span></div>
            <div className="absolute inset-x-8 bottom-8 flex justify-between eyebrow text-ink-muted"><span>Portfolio edition</span><span>2026 / 001</span></div>
          </div>
          <div className="absolute -left-6 top-10 rotate-[-8deg] rounded-2xl bg-gradient-lime px-4 py-3 font-display font-bold text-ink shadow-lime">✳ Design · Dev · Curiosity</div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-ink bg-ink py-5 text-ink-foreground">
        <div className="flex w-max animate-marquee gap-10 font-display text-3xl font-bold">
          {Array.from({ length: 2 }).flatMap((_, k) => ["Build something meaningful", "Think different", "Create digital experiences", "Always learning"].map((t) => (
            <span key={k + t} className="flex items-center gap-10"><span className="text-lime">✳</span>{t}</span>
          )))}
        </div>
      </div>

      {/* About */}
      <section id="about" className={`${W} grid gap-10 py-28 md:grid-cols-2`}>
        <div>
          <p className="eyebrow mb-4 text-muted-foreground">01 / About me</p>
          <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Curious mind.<br /><span className="text-muted-foreground">Digital soul.</span></h2>
        </div>
        <div className="space-y-6 text-lg text-muted-foreground">
          <p className="text-2xl font-semibold text-foreground">Мне интересно не только то, как работает технология, но и какое впечатление она оставляет.</p>
          <p>Я изучаю программирование, создаю Telegram-ботов, развиваю собственные веб-проекты и экспериментирую с интерфейсами. Каждый проект — возможность научиться чему-то новому и сделать следующий шаг.</p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[["01", "Think & explore"], ["∞", "Ideas in progress"]].map(([a, b]) => (
              <div key={b} className="rounded-3xl border border-border bg-card p-6 shadow-card">
                <div className="font-display text-5xl font-bold text-foreground">{a}</div>
                <div className="eyebrow mt-2">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className={`${W} py-16`}>
        <SectionTitle n="02 / Selected work" title="Made to" accent="matter." text="Идеи, над которыми я работаю. От цифровых продуктов и автоматизации до визуальных экспериментов." />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <article key={p.t} className={`group overflow-hidden rounded-[2rem] border border-border bg-card shadow-card transition-transform hover:-translate-y-1 ${p.big ? "md:col-span-2" : ""}`}>
              <div className={`relative grid place-items-center overflow-hidden bg-gradient-ink ${p.big ? "h-72" : "h-56"}`}>
                <div className="grain absolute inset-0 opacity-30" />
                <span className="font-display text-7xl font-bold text-ink-foreground transition-transform duration-500 group-hover:scale-110">{p.t.slice(0, -1).split(" ")[0]?.toLowerCase().slice(0, 1)}<span className="text-lime">.</span></span>
              </div>
              <div className="p-8">
                <p className="eyebrow text-muted-foreground">{p.n}</p>
                <h3 className="mt-3 text-4xl font-bold">{p.t}</h3>
                <p className="mt-3 max-w-xl text-muted-foreground">{p.d}</p>
                <div className="mt-6 flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="eyebrow rounded-full bg-secondary px-3 py-1.5">{t}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Проекты представлены как направления и концепции разработки. Не все функции являются готовыми публичными релизами.</p>
      </section>

      {/* Toolbox */}
      <section className={`${W} py-24`}>
        <SectionTitle n="03 / Toolbox" title="Technology is a" accent="playground." text="Инструменты, с которыми я работаю и продолжаю развиваться." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {tools.map(([i, t, d]) => (
            <div key={t} className="group rounded-3xl border border-border bg-card p-6 shadow-card transition-colors hover:bg-ink hover:text-ink-foreground">
              <div className="grid size-14 place-items-center rounded-2xl bg-lime font-display text-xl font-bold text-ink">{i}</div>
              <h3 className="mt-10 text-2xl font-bold">{t}</h3>
              <p className="eyebrow mt-1 text-muted-foreground group-hover:text-ink-muted">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lab */}
      <section className={`${W} py-16`}>
        <div className="overflow-hidden rounded-[2.5rem] bg-gradient-ink p-8 text-ink-foreground md:p-14">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4 text-lime">04 / Digital lab</p>
              <h2 className="text-5xl font-bold leading-[0.95] md:text-6xl">Ideas become<br />real things.</h2>
            </div>
            <div className="flex items-center gap-3">
              <button aria-label="Назад" onClick={() => setSlide((slide + 2) % 3)} className="grid size-12 place-items-center rounded-full border border-ink-line hover:bg-ink-soft"><ArrowLeft className="size-5" /></button>
              <span className="eyebrow tabular-nums text-ink-muted">0{slide + 1} / 03</span>
              <button aria-label="Вперёд" onClick={() => setSlide((slide + 1) % 3)} className="grid size-12 place-items-center rounded-full bg-lime text-ink"><ArrowRight className="size-5" /></button>
            </div>
          </div>
          <div key={slide} className="grid animate-rise gap-10 md:grid-cols-2 md:items-center">
            <div className="grid aspect-video place-items-center rounded-3xl border border-ink-line bg-ink-soft font-display text-7xl font-bold text-lime">{cur.art}</div>
            <div>
              <p className="eyebrow text-ink-muted">{cur.k}</p>
              <h3 className="mt-3 text-4xl font-bold">{cur.t}</h3>
              <p className="mt-4 text-ink-muted">{cur.d}</p>
              <div className="mt-8"><Pill href={cur.href} variant="lime">{cur.cta}</Pill></div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className={`${W} py-24`}>
        <SectionTitle n="05 / Expertise" title="Skills with" accent="real depth." text="Техническая база, инженерное мышление и постоянная практика. Основной фокус — программирование и создание цифровых решений." />
        <div className="grid gap-4 md:grid-cols-2">
          {skills.map(([n, i, lvl, t, d, tags]) => (
            <div key={t} className="rounded-[2rem] border border-border bg-card p-8 shadow-card">
              <div className="flex items-start justify-between">
                <div className="grid size-16 place-items-center rounded-2xl bg-ink font-display text-xl font-bold text-lime">{i}</div>
                <span className="eyebrow text-muted-foreground">{n}</span>
              </div>
              <p className="eyebrow mt-8 inline-block rounded-full bg-lime px-3 py-1 text-ink">{lvl}</p>
              <h3 className="mt-4 text-3xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
              <div className="mt-6 flex gap-2">{tags.map((x) => <span key={x} className="eyebrow rounded-full border border-border px-3 py-1.5">{x}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Accounts teaser */}
      <section className={`${W} py-16`}>
        <SectionTitle n="06 / Telegram marketplace" title="Telegram" accent="accounts." text="Отдельное направление — продажа Telegram-аккаунтов. Уточняйте актуальное наличие, характеристики и условия передачи перед оформлением." />
        <div className="grid gap-4 md:grid-cols-3">
          {accountCats.map((c, k) => (
            <div key={c.t} className="flex flex-col rounded-[2rem] border border-border bg-card p-7 shadow-card">
              <div className="flex justify-between"><span className="font-display text-4xl text-foreground">{c.i}</span><span className="eyebrow text-muted-foreground">Telegram / 0{k + 1}</span></div>
              <p className="eyebrow mt-8 text-muted-foreground">{c.s}</p>
              <h3 className="mt-2 text-2xl font-bold">{c.t}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{c.d}</p>
              <div className="mt-6"><Pill href={tgText(c.msg)} variant="ghost">{c.cta}</Pill></div>
            </div>
          ))}
        </div>
        <div className="mt-5 flex gap-4 rounded-3xl bg-secondary p-6 text-sm text-muted-foreground">
          <Info className="size-5 shrink-0 text-foreground" />
          <p>Конкретные аккаунты, цены и остатки здесь не указаны, чтобы не публиковать неактуальные предложения. Перед сделкой проверяйте происхождение аккаунта, безопасность передачи и соответствие правилам Telegram. Не передавайте третьим лицам свои личные данные и коды доступа.</p>
        </div>
        <div className="mt-6"><Pill href="/telegram-accounts">Открыть полный каталог</Pill></div>
      </section>

      {/* Certs */}
      <section id="certs" className={`${W} py-24`}>
        <SectionTitle n="07 / Credentials" title="Proof of" accent="progress." text="Сертификаты и подтверждения компетенций — отдельная часть профессионального профиля." />
        <div className="grid gap-4 md:grid-cols-3">
          {certs.map(([k, t, s, cap]) => (
            <figure key={k}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-card">
                <div className="grain absolute inset-0 opacity-50" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex justify-between eyebrow text-muted-foreground"><span>{k}</span><Check className="size-4 text-foreground" /></div>
                  <div><h3 className="text-3xl font-bold">{t}</h3><p className="eyebrow mt-1 text-muted-foreground">{s}</p></div>
                  <div className="flex justify-between eyebrow"><span>chcode.</span><span>2026</span></div>
                </div>
              </div>
              <figcaption className="mt-3 px-2 text-sm font-semibold">{cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className={`${W} py-20 text-center`}>
        <p className="eyebrow text-muted-foreground">The philosophy</p>
        <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-[0.95] md:text-7xl">Great things are built from <span className="rounded-2xl bg-lime px-3">curiosity.</span></h2>
        <p className="mx-auto mt-8 max-w-xl text-muted-foreground">Не бояться пробовать. Не останавливаться на первом варианте. Учиться на каждом проекте, замечать детали и делать следующий результат немного лучше предыдущего.</p>
      </section>

      {/* Contact */}
      <section id="contact" className={`${W} py-16`}>
        <div className="grid gap-10 rounded-[2.5rem] bg-gradient-lime p-8 text-ink md:grid-cols-[1.2fr_1fr] md:p-14">
          <div>
            <p className="eyebrow mb-4">08 / Get in touch</p>
            <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Let's make something great.</h2>
            <p className="mt-6 text-lg">Есть идея? Давай обсудим.</p>
            <div className="mt-8"><Pill href={TG}>Написать в Telegram</Pill></div>
          </div>
          <div className="grid gap-3 self-end">
            {[["Россия / RU", "chcode@mail.ru", "Для обращений на русском языке"], ["International", "chcodeus@gmail.com", "Можно писать на удобном языке"]].map(([k, e, d]) => (
              <a key={e} href={`mailto:${e}`} className="rounded-3xl bg-ink p-6 text-ink-foreground transition-transform hover:-translate-y-1">
                <p className="eyebrow text-lime">{k}</p>
                <p className="mt-2 font-display text-2xl font-bold">{e} ↗</p>
                <p className="text-sm text-ink-muted">{d}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <NewYear />
      <Footer />
    </div>
  );
}
