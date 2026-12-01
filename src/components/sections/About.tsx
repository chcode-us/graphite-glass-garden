import { Reveal } from "@/components/ui-kit/Reveal";
import { trackSpotlight } from "@/lib/spotlight";
import { card, container } from "@/components/ui-kit/styles";

export function About() {
  return (
    <section id="about" className={`${container} grid gap-10 py-28 md:grid-cols-2`}>
      <Reveal>
        <p className="eyebrow mb-4 text-muted-foreground">01 / About me</p>
        <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Curious mind.<br /><span className="text-gradient">Digital soul.</span></h2>
      </Reveal>
      <Reveal delay={120} className="space-y-6 text-lg text-muted-foreground">
        <p className="text-2xl font-semibold text-foreground">Мне интересно не только то, как работает технология, но и какое впечатление она оставляет.</p>
        <p>Я изучаю программирование, создаю Telegram-ботов, развиваю собственные веб-проекты и экспериментирую с интерфейсами. Каждый проект — возможность научиться чему-то новому и сделать следующий шаг.</p>
        <div className="grid grid-cols-2 gap-4 pt-4">
          {[["01", "Think & explore"], ["∞", "Ideas in progress"]].map(([a, b]) => (
            <div key={b} onMouseMove={trackSpotlight} className={`${card} p-6`}>
              <div className="font-display text-5xl font-bold text-lime">{a}</div>
              <div className="eyebrow mt-2">{b}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
