import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { Footer, Header, NewYear, Pill, SectionTitle, TG, tgText } from "@/components/site/shared";
import { Backdrop } from "@/components/site/fx";

export const Route = createFileRoute("/telegram-accounts")({
  head: () => ({
    meta: [
      { title: "Каталог Telegram-аккаунтов — chcode." },
      { name: "description", content: "Подбор и продажа Telegram-аккаунтов: личные, под задачу и оптом. Наличие и условия — лично в Telegram." },
      { property: "og:title", content: "Telegram accounts — chcode." },
      { property: "og:description", content: "Личные аккаунты, подбор под задачу и оптовые предложения. Условия — напрямую у @vlaidst." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Accounts,
});

const W = "mx-auto w-[min(1180px,calc(100%-2rem))]";
const cats = [
  { i: "✳", t: "Личные аккаунты", s: "Наличие по запросу", d: "Уточните доступные варианты, характеристики и условия передачи.", cta: "Узнать подробнее", msg: "Здравствуйте! Хочу узнать о личных Telegram-аккаунтах." },
  { i: "@", t: "Подбор аккаунта", s: "Под задачу", d: "Опишите, какие параметры важны, — обсудим возможные варианты.", cta: "Подобрать аккаунт", msg: "Здравствуйте! Хочу подобрать Telegram-аккаунт под задачу." },
  { i: "✧", t: "Оптовые предложения", s: "По согласованию", d: "Для объёмного запроса укажите количество и желаемые характеристики.", cta: "Запросить условия", msg: "Здравствуйте! Интересуют оптовые предложения по Telegram-аккаунтам." },
];
const steps = [["Запрос", "Напишите, какой аккаунт и для какой задачи вам нужен."], ["Детали", "Уточните характеристики, происхождение, доступность и цену."], ["Согласование", "До оплаты согласуйте все условия и способ безопасной передачи."], ["Проверка", "Проверьте полученный доступ и согласованные параметры."]];

function Accounts() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Backdrop />
      <Header links={[{ href: "/", label: "Портфолио" }, { href: "#catalog", label: "Каталог" }, { href: "#process", label: "Как купить" }]} />
      <section className={`${W} grid gap-10 pb-20 pt-20 md:grid-cols-[1.3fr_1fr] md:items-center md:pt-28`}>
        <div className="animate-rise">
          <p className="eyebrow mb-6 text-muted-foreground">chcode / telegram market</p>
          <h1 className="text-[clamp(4rem,10vw,8.5rem)] font-bold leading-[0.85]">Telegram<br /><span className="text-muted-foreground">accounts.</span></h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">Подбор и продажа Telegram-аккаунтов. Напишите напрямую, чтобы получить список доступных вариантов, характеристики и условия передачи.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Pill href="#catalog">Смотреть категории</Pill><Pill href={TG} variant="lime">Связаться в Telegram</Pill></div>
        </div>
        <div className="animate-float relative aspect-square overflow-hidden rounded-[2.5rem] relative glass p-8 text-ink-foreground shadow-card">
          <div className="absolute -bottom-20 -right-20 size-72 rounded-full bg-lime/25 blur-3xl" />
          <p className="eyebrow text-ink-muted">Account market / 2027</p>
          <div className="absolute inset-0 grid place-items-center whitespace-nowrap font-display text-[7rem] font-bold tracking-tighter"><span>tg<span className="text-lime">.</span></span></div>
          <p className="eyebrow absolute bottom-8 left-8 text-ink-muted">chcode. · direct contact</p>
        </div>
      </section>

      <section id="catalog" className={`${W} py-16`}>
        <SectionTitle n="01 / Catalogue" title="Выбери формат" accent="своего запроса." text="На странице представлены категории, а не фиктивные объявления. Конкретные позиции, цена и доступность подтверждаются лично перед сделкой." />
        <div className="grid gap-4 md:grid-cols-3">
          {cats.map((c, k) => (
            <div key={c.t} className="flex flex-col rounded-[2rem] relative glass p-7 shadow-card transition-transform hover:-translate-y-1">
              <div className="flex justify-between"><span className="grid size-14 place-items-center rounded-2xl bg-lime font-display text-2xl text-background">{c.i}</span><span className="eyebrow text-muted-foreground">Telegram / 0{k + 1}</span></div>
              <p className="eyebrow mt-8 text-muted-foreground">{c.s}</p>
              <h3 className="mt-2 text-2xl font-bold">{c.t}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{c.d}</p>
              <div className="mt-6"><Pill href={tgText(c.msg)}>{c.cta}</Pill></div>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className={`${W} py-20`}>
        <SectionTitle n="02 / Simple process" title="Чётко. Лично." accent="Без сюрпризов." />
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map(([t, d], k) => (
            <div key={t} className="rounded-[2rem] relative glass p-7 shadow-card">
              <p className="eyebrow text-muted-foreground">Step / 0{k + 1}</p>
              <div className="mt-6 font-display text-6xl font-bold text-lime/30">0{k + 1}</div>
              <h3 className="mt-2 text-2xl font-bold">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 flex gap-4 rounded-3xl bg-secondary p-6 text-sm text-muted-foreground">
          <Info className="size-5 shrink-0 text-foreground" />
          <p>Передача аккаунтов должна соответствовать правилам Telegram и применимому законодательству. Не используйте аккаунты для спама, мошенничества, выдачи себя за других людей или обхода ограничений. Не передавайте продавцу или покупателю личные пароли и коды доступа от других сервисов.</p>
        </div>
      </section>

      <section className={`${W} py-16`}>
        <div className="rounded-[2.5rem] bg-gradient-lime p-8 text-background md:p-14">
          <p className="eyebrow mb-4">03 / Contact</p>
          <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Need details?<br />Let's talk.</h2>
          <p className="mt-6 text-lg">Актуальный список и условия — в личных сообщениях.</p>
          <div className="mt-8"><Pill href={TG}>Написать @vlaidst</Pill></div>
        </div>
      </section>
      <NewYear />
      <Footer />
    </div>
  );
}
