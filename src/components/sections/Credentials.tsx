import { Check } from "lucide-react";
import { SectionTitle } from "@/components/ui-kit/SectionTitle";
import { Reveal } from "@/components/ui-kit/Reveal";
import { certs } from "@/data/content";
import { trackSpotlight } from "@/lib/spotlight";
import { card, container } from "@/components/ui-kit/styles";

export function Credentials() {
  return (
    <section id="certs" className={`${container} py-16`}>
      <Reveal><SectionTitle n="06 / Credentials" title="Proof of" accent="progress." text="Сертификаты и подтверждения компетенций — отдельная часть профессионального профиля." /></Reveal>
      <div className="grid gap-4 md:grid-cols-3">
        {certs.map(([k, t, cap], i) => (
          <Reveal key={k} delay={i * 80}>
            <div onMouseMove={trackSpotlight} className={`${card} flex aspect-[4/3] flex-col justify-between p-6`}>
              <div className="flex justify-between eyebrow text-muted-foreground"><span>{k}</span><Check className="size-4 text-lime" /></div>
              <h3 className="text-3xl font-bold">{t}</h3>
              <div className="flex justify-between eyebrow"><span>chcode.</span><span>2026</span></div>
            </div>
            <p className="mt-3 px-2 text-sm font-semibold">{cap}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
