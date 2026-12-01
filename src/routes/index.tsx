import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Lab } from "@/components/sections/Lab";
import { AccountsTeaser } from "@/components/sections/AccountsTeaser";
import { Credentials } from "@/components/sections/Credentials";
import { Philosophy } from "@/components/sections/Philosophy";
import { Contact } from "@/components/sections/Contact";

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

const nav = [
  { href: "#services", label: "Направления" },
  { href: "#projects", label: "Проекты" },
  { href: "/telegram-accounts", label: "Аккаунты" },
  { href: "#contact", label: "Контакты" },
];

function Index() {
  return (
    <PageShell nav={nav}>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Lab />
      <AccountsTeaser />
      <Credentials />
      <Philosophy />
      <Contact />
    </PageShell>
  );
}
