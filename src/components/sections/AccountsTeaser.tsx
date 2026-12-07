import { Info } from "lucide-react";
import { Pill } from "@/components/ui-kit/Pill";
import { SectionTitle } from "@/components/ui-kit/SectionTitle";
import { Reveal } from "@/components/ui-kit/Reveal";
import { accountCats } from "@/data/content";
import { tgText } from "@/lib/links";
import { trackSpotlight } from "@/lib/spotlight";
import { card, container } from "@/components/ui-kit/styles";

export function AccountsTeaser() {
  return (
    <section className={`${container} py-24`}>
      <Reveal><SectionTitle n="05 / Telegram marketplace" title="Telegram" accent="accounts." text="Отдельное направление — продажа Telegram-аккаунтов. Уточняйте актуальное наличие, характеристики и условия передачи перед оформлением." /></Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {accountCats.map((c, k) => (
          <Reveal key={c.t} delay={k * 80}>
            <div onMouseMove={trackSpotlight} className={`${card} flex h-full flex-col p-7`}>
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
      <div className="mt-6"><Pill href={`${import.meta.env.BASE_URL}telegram-accounts`}>Открыть полный каталог</Pill></div>
    </section>
  );
}
