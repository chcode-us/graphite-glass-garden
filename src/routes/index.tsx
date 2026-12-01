import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, Bot, Check, Code2, Copy, Cpu, Github, Globe, Info, Mail, Search, Send, Server, Workflow } from "lucide-react";
import { Footer, Header, NewYear, Pill, SectionTitle, TG, tgText } from "@/components/site/shared";
import { Backdrop, Floater, Reveal, spot, usePointer } from "@/components/site/fx";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "chcode. — Telegram-боты, автоматизация и веб-разработка" },
      { name: "description", content: "Егор (chcode): Telegram-боты, парсеры, автоматизация бизнес-процессов, сайты и настройка серверов. C++ и Python." },
      { property: "og:title", content: "chcode. — Ideas into reality" },
      { property: "og:description", content: "Боты, парсеры, автоматизация для Авито и чатов, сайты и серверы. Связь — @vlaidst в Telegram." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const W = "mx-auto w-[min(1180px,calc(100%-2rem))]";
const card = "spotlight relative glass overflow-hidden rounded-[2rem] transition-transform duration-300 hover:-translate-y-1";

const services = [
  { I: Bot, t: "Telegram-боты", d: "Боты, игровые механики, магазины и системы управления.", tags: ["Python", "Aiogram", "SQLite"] },
  { I: Search, t: "Парсеры", d: "Сбор и обработка данных с сайтов и площадок.", tags: ["Python", "Requests", "Data"] },
  { I: Workflow, t: "Автоматизация", d: "Бизнес-процессы для Авито и чатов: меньше рутины, больше возможностей.", tags: ["Avito", "Chats", "Integrations"] },
  { I: Globe, t: "Сайты", d: "Веб-интерфейсы и лендинги с вниманием к деталям и типографике.", tags: ["HTML/CSS", "JavaScript", "UI/UX"] },
  { I: Server, t: "Серверы", d: "Настройка серверов, деплой ботов и сайтов, стабильная работа.", tags: ["Linux", "Deploy", "VPS"] },
  { I: Cpu, t: "C++ / Python", d: "Профессиональный уровень: системное программирование, backend-логика.", tags: ["OOP", "Algorithms", "Backend"] },
];
const stack = ["C++", "Python", "Aiogram", "SQLite", "JavaScript", "HTML / CSS", "UI / UX", "Linux", "Telegram API", "Git"];

const lab = [
  { k: "01 / Engineering", t: "Код, который решает задачи.", d: "Разработка логики, инструментов и систем. Внимание к архитектуре, качеству реализации и результату.", art: "</>" },
  { k: "02 / Digital products", t: "Цифровой опыт с характером.", d: "Сайты, интерфейсы и продуктовые концепции, в которых визуальная система работает вместе с функциональностью.", art: "web." },
  { k: "03 / Automation", t: "Меньше рутины. Больше возможностей.", d: "Telegram-боты, автоматизация процессов и цифровые инструменты, которые экономят время.", art: "bot" },
];

const accountCats = [
  { i: "✳", t: "Личные аккаунты", s: "Наличие по запросу", d: "Подбор вариантов с характеристиками и условиями передачи после уточнения запроса.", cta: "Узнать подробнее", msg: "Здравствуйте! Хочу узнать о личных Telegram-аккаунтах." },
  { i: "@", t: "Аккаунты под задачу", s: "Под задачу", d: "Обсудим назначение, нужные параметры и доступные варианты до покупки.", cta: "Подобрать аккаунт", msg: "Здравствуйте! Хочу подобрать Telegram-аккаунт под задачу." },
  { i: "✧", t: "Оптовые предложения", s: "По согласованию", d: "Если нужен объём, напишите количество и желаемые параметры — обсудим доступность.", cta: "Запросить условия", msg: "Здравствуйте! Интересуют оптовые предложения по Telegram-аккаунтам." },
];

const certs = [
  ["Document / 01", "Госуслуги & hh.ru", "Профили на Госуслугах и hh.ru"],
  ["Skill validation / 02", "C++", "C++ — профессиональный уровень"],
  ["Skill validation / 03", "Python", "Python — профессиональный уровень"],
];

const contacts = [
  { I: Send, k: "Telegram", v: "@vlaidst", href: TG },
  { I: Github, k: "GitHub", v: "github.com/chcode-us", href: "https://github.com/chcode-us" },
  { I: Mail, k: "Россия / RU", v: "chcode@mail.ru", href: "mailto:chcode@mail.ru" },
  { I: Mail, k: "International", v: "chcodeus@gmail.com", href: "mailto:chcodeus@gmail.com" },
];

function copy(v: string) {
  navigator.clipboard.writeText(v).then(
    () => toast.success("Скопировано", { description: v }),
    () => toast.error("Не удалось скопировать"),
  );
}

function Index() {
  const p = usePointer();
  const [slide, setSlide] = useState(0);
  const cur = lab[slide]!;
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Backdrop />
      <Header links={[{ href: "#services", label: "Направления" }, { href: "#projects", label: "Проекты" }, { href: "/telegram-accounts", label: "Аккаунты" }, { href: "#contact", label: "Контакты" }]} />

      {/* Hero */}
      <section className={`${W} relative flex min-h-[88vh] flex-col items-center justify-center py-24 text-center`}>
        <Floater p={p} depth={-30} className="left-0 top-16 hidden sm:block" dur={7}>
          <div className="relative glass grid size-24 place-items-center rounded-3xl"><Code2 className="size-10 text-lime" /></div>
        </Floater>
        <Floater p={p} depth={40} className="right-2 top-0 md:top-24" dur={5}>
          <div className="relative glass rounded-2xl px-4 py-3 text-left">
            <p className="eyebrow text-muted-foreground">bot.status</p>
            <p className="font-mono text-sm text-lime">● online</p>
          </div>
        </Floater>
        <Floater p={p} depth={-50} className="bottom-16 left-4 md:left-16" dur={8}>
          <div className="size-20 rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--lime),var(--indigo)_60%,transparent_75%)] opacity-80 shadow-lime md:size-28" />
        </Floater>
        <Floater p={p} depth={25} className="bottom-24 right-0 hidden sm:block" dur={6}>
          <div className="relative glass flex items-center gap-2 rounded-full px-4 py-2 font-mono text-sm"><Bot className="size-4 text-lime" /> aiogram 3</div>
        </Floater>
        <Floater p={p} depth={60} className="right-1/4 top-6 hidden md:block" dur={9}>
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

      {/* Marquee */}
      <div className="relative glass overflow-hidden py-5">
        <div className="flex w-max animate-marquee gap-10 font-display text-2xl font-bold md:text-3xl">
          {Array.from({ length: 2 }).flatMap((_, k) => ["Build something meaningful", "Think different", "Create digital experiences", "Always learning"].map((t) => (
            <span key={k + t} className="flex items-center gap-10"><span className="text-lime">✳</span>{t}</span>
          )))}
        </div>
      </div>

      {/* About */}
      <section id="about" className={`${W} grid gap-10 py-28 md:grid-cols-2`}>
        <Reveal>
          <p className="eyebrow mb-4 text-muted-foreground">01 / About me</p>
          <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Curious mind.<br /><span className="text-gradient">Digital soul.</span></h2>
        </Reveal>
        <Reveal delay={120} className="space-y-6 text-lg text-muted-foreground">
          <p className="text-2xl font-semibold text-foreground">Мне интересно не только то, как работает технология, но и какое впечатление она оставляет.</p>
          <p>Я изучаю программирование, создаю Telegram-ботов, развиваю собственные веб-проекты и экспериментирую с интерфейсами. Каждый проект — возможность научиться чему-то новому и сделать следующий шаг.</p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[["01", "Think & explore"], ["∞", "Ideas in progress"]].map(([a, b]) => (
              <div key={b} onMouseMove={spot} className={`${card} p-6`}>
                <div className="font-display text-5xl font-bold text-lime">{a}</div>
                <div className="eyebrow mt-2">{b}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Services & stack */}
      <section id="services" className={`${W} py-16`}>
        <Reveal><SectionTitle n="02 / Стек и направления" title="Technology is a" accent="playground." text="Чем я занимаюсь и с какими инструментами работаю." /></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ I, t, d, tags }, k) => (
            <Reveal key={t} delay={k * 70}>
              <div onMouseMove={spot} className={`${card} group h-full p-7`}>
                <div className="relative glass grid size-14 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"><I className="size-6 text-lime" /></div>
                <h3 className="mt-8 text-2xl font-bold">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
                <div className="mt-6 flex flex-wrap gap-2">{tags.map((x) => <span key={x} className="eyebrow rounded-full bg-secondary px-3 py-1.5">{x}</span>)}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6 flex flex-wrap gap-3">
          {stack.map((s) => <span key={s} className="tap relative glass rounded-full px-4 py-2 font-mono text-sm transition-colors hover:text-lime">{s}</span>)}
        </Reveal>
      </section>

      {/* Projects bento */}
      <section id="projects" className={`${W} py-24`}>
        <Reveal><SectionTitle n="03 / Selected work" title="Made to" accent="matter." text="Идеи, над которыми я работаю. От цифровых продуктов и автоматизации до визуальных экспериментов." /></Reveal>
        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4">
          <Reveal className="md:col-span-2 md:row-span-2">
            <article onMouseMove={spot} className={`${card} flex h-full flex-col p-8`}>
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
            <article onMouseMove={spot} className={`${card} h-full p-8`}>
              <p className="eyebrow text-muted-foreground">02 — Automation</p>
              <div className="my-5 flex flex-wrap gap-2 font-mono text-xs">
                {["↳ New request", "⌘ Process data", "✳ Smart action", "✓ Done"].map((s, i) => <span key={s} className={`rounded-full px-3 py-1.5 ${i === 3 ? "bg-gradient-lime text-background" : "bg-secondary"}`}>{s}</span>)}
              </div>
              <h3 className="text-3xl font-bold">Telegram Bots.</h3>
              <p className="mt-2 text-muted-foreground">Боты, игровые механики, автоматизация процессов и системы управления. Инструменты, которые упрощают повседневные задачи.</p>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article onMouseMove={spot} className={`${card} h-full p-7`}>
              <p className="eyebrow text-muted-foreground">03 — Creative dev</p>
              <div className="my-4 font-display text-5xl font-bold">web<span className="text-lime">.</span></div>
              <h3 className="text-2xl font-bold">Web experiments.</h3>
              <p className="mt-2 text-sm text-muted-foreground">Интерфейсы, сайты и визуальные концепции.</p>
            </article>
          </Reveal>
          <Reveal delay={240}>
            <a href="/telegram-accounts" onMouseMove={spot} className={`${card} flex h-full flex-col p-7`}>
              <p className="eyebrow text-muted-foreground">04 — Marketplace</p>
              <div className="my-4 font-display text-5xl font-bold">tg<span className="text-lime">.</span></div>
              <h3 className="text-2xl font-bold">Telegram accounts ↗</h3>
              <p className="mt-2 text-sm text-muted-foreground">Каталог и подбор аккаунтов.</p>
            </a>
          </Reveal>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">Проекты представлены как направления и концепции разработки. Не все функции являются готовыми публичными релизами.</p>
      </section>

      {/* Lab */}
      <section className={`${W} py-16`}>
        <Reveal>
          <div className="relative glass overflow-hidden rounded-[2.5rem] p-8 md:p-14">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-4 text-lime">04 / Digital lab</p>
                <h2 className="text-5xl font-bold leading-[0.95] md:text-6xl">Ideas become<br />real things.</h2>
              </div>
              <div className="flex items-center gap-3">
                <button aria-label="Назад" onClick={() => setSlide((slide + 2) % 3)} className="tap relative glass grid size-12 place-items-center rounded-full"><ArrowLeft className="size-5" /></button>
                <span className="eyebrow tabular-nums text-muted-foreground">0{slide + 1} / 03</span>
                <button aria-label="Вперёд" onClick={() => setSlide((slide + 1) % 3)} className="tap grid size-12 place-items-center rounded-full bg-gradient-lime text-background shadow-lime"><ArrowRight className="size-5" /></button>
              </div>
            </div>
            <div key={slide} className="grid animate-rise gap-10 md:grid-cols-2 md:items-center">
              <div className="relative glass grid aspect-video place-items-center rounded-3xl font-display text-7xl font-bold text-lime">{cur.art}</div>
              <div>
                <p className="eyebrow text-muted-foreground">{cur.k}</p>
                <h3 className="mt-3 text-4xl font-bold">{cur.t}</h3>
                <p className="mt-4 text-muted-foreground">{cur.d}</p>
                <div className="mt-8"><Pill href={TG} variant="lime">Обсудить задачу</Pill></div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Accounts teaser */}
      <section className={`${W} py-24`}>
        <Reveal><SectionTitle n="05 / Telegram marketplace" title="Telegram" accent="accounts." text="Отдельное направление — продажа Telegram-аккаунтов. Уточняйте актуальное наличие, характеристики и условия передачи перед оформлением." /></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {accountCats.map((c, k) => (
            <Reveal key={c.t} delay={k * 80}>
              <div onMouseMove={spot} className={`${card} flex h-full flex-col p-7`}>
                <div className="flex justify-between"><span className="font-display text-4xl text-lime">{c.i}</span><span className="eyebrow text-muted-foreground">Telegram / 0{k + 1}</span></div>
                <p className="eyebrow mt-8 text-muted-foreground">{c.s}</p>
                <h3 className="mt-2 text-2xl font-bold">{c.t}</h3>
                <p className="mt-2 flex-1 text-muted-foreground">{c.d}</p>
                <div className="mt-6"><Pill href={tgText(c.msg)} variant="ghost">{c.cta}</Pill></div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="relative glass mt-5 flex gap-4 rounded-3xl p-6 text-sm text-muted-foreground">
          <Info className="size-5 shrink-0 text-lime" />
          <p>Конкретные аккаунты, цены и остатки здесь не указаны, чтобы не публиковать неактуальные предложения. Перед сделкой проверяйте происхождение аккаунта, безопасность передачи и соответствие правилам Telegram. Не передавайте третьим лицам свои личные данные и коды доступа.</p>
        </div>
        <div className="mt-6"><Pill href="/telegram-accounts">Открыть полный каталог</Pill></div>
      </section>

      {/* Certs */}
      <section id="certs" className={`${W} py-16`}>
        <Reveal><SectionTitle n="06 / Credentials" title="Proof of" accent="progress." text="Сертификаты и подтверждения компетенций — отдельная часть профессионального профиля." /></Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {certs.map(([k, t, cap], i) => (
            <Reveal key={k} delay={i * 80}>
              <div onMouseMove={spot} className={`${card} flex aspect-[4/3] flex-col justify-between p-6`}>
                <div className="flex justify-between eyebrow text-muted-foreground"><span>{k}</span><Check className="size-4 text-lime" /></div>
                <h3 className="text-3xl font-bold">{t}</h3>
                <div className="flex justify-between eyebrow"><span>chcode.</span><span>2026</span></div>
              </div>
              <p className="mt-3 px-2 text-sm font-semibold">{cap}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className={`${W} py-24 text-center`}>
        <Reveal>
          <p className="eyebrow text-muted-foreground">The philosophy</p>
          <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-[0.95] md:text-7xl">Great things are built from <span className="text-gradient">curiosity.</span></h2>
          <p className="mx-auto mt-8 max-w-xl text-muted-foreground">Не бояться пробовать. Не останавливаться на первом варианте. Учиться на каждом проекте, замечать детали и делать следующий результат немного лучше предыдущего.</p>
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className={`${W} py-16`}>
        <Reveal>
          <div className="relative glass overflow-hidden rounded-[2.5rem] p-8 md:p-14">
            <div className="absolute -right-24 -top-24 size-72 rounded-full bg-lime/20 blur-3xl" />
            <p className="eyebrow mb-4 text-lime">07 / Get in touch</p>
            <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Let's make<br />something great.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Есть идея? Давай обсудим.</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {contacts.map(({ I, k, v, href }) => (
                <div key={v} onMouseMove={spot} className={`${card} flex items-center gap-4 rounded-3xl p-4`}>
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex min-w-0 flex-1 items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-lime text-background"><I className="size-5" /></span>
                    <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{k}</span><span className="block truncate font-display text-lg font-bold">{v}</span></span>
                  </a>
                  <button aria-label={`Скопировать ${v}`} onClick={() => copy(v)} className="tap relative glass grid size-11 shrink-0 place-items-center rounded-full hover:text-lime"><Copy className="size-4" /></button>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <NewYear />
      <Footer />
    </div>
  );
}
