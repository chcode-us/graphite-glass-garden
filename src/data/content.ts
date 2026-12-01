// All page copy lives here so sections stay purely presentational.
import { Bot, Cpu, Globe, Mail, Search, Server, Workflow } from "lucide-react";
import { GithubIcon, TelegramIcon } from "@/components/ui-kit/BrandIcons";
import { GITHUB, TG } from "@/lib/links";

export const services = [
  { I: Bot, t: "Telegram-боты", d: "Боты, игровые механики, магазины и системы управления.", tags: ["Python", "Aiogram", "SQLite"] },
  { I: Search, t: "Парсеры", d: "Сбор и обработка данных с сайтов и площадок.", tags: ["Python", "Requests", "Data"] },
  { I: Workflow, t: "Автоматизация", d: "Бизнес-процессы для Авито и чатов: меньше рутины, больше возможностей.", tags: ["Avito", "Chats", "Integrations"] },
  { I: Globe, t: "Сайты", d: "Веб-интерфейсы и лендинги с вниманием к деталям и типографике.", tags: ["HTML/CSS", "JavaScript", "UI/UX"] },
  { I: Server, t: "Серверы", d: "Настройка серверов, деплой ботов и сайтов, стабильная работа.", tags: ["Linux", "Deploy", "VPS"] },
  { I: Cpu, t: "C++ / Python", d: "Профессиональный уровень: системное программирование, backend-логика.", tags: ["OOP", "Algorithms", "Backend"] },
];
export const stack = ["C++", "Python", "Aiogram", "SQLite", "JavaScript", "HTML / CSS", "UI / UX", "Linux", "Telegram API", "Git"];

export const lab = [
  { k: "01 / Engineering", t: "Код, который решает задачи.", d: "Разработка логики, инструментов и систем. Внимание к архитектуре, качеству реализации и результату.", art: "</>" },
  { k: "02 / Digital products", t: "Цифровой опыт с характером.", d: "Сайты, интерфейсы и продуктовые концепции, в которых визуальная система работает вместе с функциональностью.", art: "web." },
  { k: "03 / Automation", t: "Меньше рутины. Больше возможностей.", d: "Telegram-боты, автоматизация процессов и цифровые инструменты, которые экономят время.", art: "bot" },
];

export const accountCats = [
  { i: "✳", t: "Личные аккаунты", s: "Наличие по запросу", d: "Подбор вариантов с характеристиками и условиями передачи после уточнения запроса.", cta: "Узнать подробнее", msg: "Здравствуйте! Хочу узнать о личных Telegram-аккаунтах." },
  { i: "@", t: "Аккаунты под задачу", s: "Под задачу", d: "Обсудим назначение, нужные параметры и доступные варианты до покупки.", cta: "Подобрать аккаунт", msg: "Здравствуйте! Хочу подобрать Telegram-аккаунт под задачу." },
  { i: "✧", t: "Оптовые предложения", s: "По согласованию", d: "Если нужен объём, напишите количество и желаемые параметры — обсудим доступность.", cta: "Запросить условия", msg: "Здравствуйте! Интересуют оптовые предложения по Telegram-аккаунтам." },
];

export const certs = [
  ["Document / 01", "Госуслуги & hh.ru", "Профили на Госуслугах и hh.ru"],
  ["Skill validation / 02", "C++", "C++ — профессиональный уровень"],
  ["Skill validation / 03", "Python", "Python — профессиональный уровень"],
];

export const contacts = [
  { I: TelegramIcon, k: "Telegram", v: "@vlaidst", href: TG },
  { I: GithubIcon, k: "GitHub", v: "github.com/chcode-us", href: GITHUB },
  { I: Mail, k: "Россия / RU", v: "chcode@mail.ru", href: "mailto:chcode@mail.ru" },
  { I: Mail, k: "International", v: "chcodeus@gmail.com", href: "mailto:chcodeus@gmail.com" },
];
