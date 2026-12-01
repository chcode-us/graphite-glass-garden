import { SectionTitle } from "@/components/ui-kit/SectionTitle";
import { Reveal } from "@/components/ui-kit/Reveal";
import { services, stack } from "@/data/content";
import { trackSpotlight } from "@/lib/spotlight";
import { card, container } from "@/components/ui-kit/styles";

export function Services() {
  return (
    <section id="services" className={`${container} py-16`}>
      <Reveal><SectionTitle n="02 / Стек и направления" title="Technology is a" accent="playground." text="Чем я занимаюсь и с какими инструментами работаю." /></Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ I, t, d, tags }, k) => (
          <Reveal key={t} delay={k * 70}>
            <div onMouseMove={trackSpotlight} className={`${card} group h-full p-7`}>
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
  );
}
