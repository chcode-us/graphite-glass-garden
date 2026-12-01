import { Fireworks } from "./Fireworks";
import { POEM } from "./poem";
import { Pill } from "@/components/ui-kit/Pill";
import { Reveal } from "@/components/ui-kit/Reveal";
import { TelegramIcon } from "@/components/ui-kit/BrandIcons";
import { useInView } from "@/hooks/use-in-view";
import { tgText } from "@/lib/links";

const stanzas = POEM.split("\n\n");

export function Greeting() {
  const [ref, visible] = useInView<HTMLDivElement>({ once: false, threshold: 0 });

  return (
    <div ref={ref} className="relative -m-8 min-h-screen overflow-hidden p-8 md:-m-14 md:p-14">
      <Fireworks active={visible} />
      <div className="relative mx-auto max-w-3xl py-16 text-center">
        <p className="eyebrow animate-rise text-lime">chcode / birthday & new year edition</p>
        <div className="animate-glow animate-rise select-none font-display text-[clamp(7rem,28vw,18rem)] font-bold leading-none tracking-tighter text-gradient [animation-delay:200ms]">
          2027
        </div>
        <h2 className="animate-rise text-4xl font-bold leading-tight md:text-6xl [animation-delay:500ms]">
          С наступающим 2027-м <br className="hidden md:block" />и моим днём рождения!
        </h2>

        <div className="mt-16 space-y-6 text-left">
          {stanzas.map((stanza, i) => (
            <Reveal key={i} delay={i * 120}>
              <p className="relative glass whitespace-pre-line rounded-3xl p-6 text-muted-foreground md:p-8 md:text-lg">
                <span className="eyebrow mb-3 block text-lime">0{i + 1}</span>
                {stanza}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="font-display text-2xl">Без лишних иллюзий,</p>
          <p className="mt-1 font-display text-5xl font-bold text-gradient">chcode.</p>
          <div className="mt-10 flex justify-center">
            <Pill href={tgText("С Новым 2027 годом и с днём рождения! 🎆")} variant="lime">
              <TelegramIcon className="size-4" /> Поздравить в ответ
            </Pill>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
