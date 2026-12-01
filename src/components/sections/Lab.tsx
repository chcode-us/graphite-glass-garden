import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Pill } from "@/components/ui-kit/Pill";
import { Reveal } from "@/components/ui-kit/Reveal";
import { lab } from "@/data/content";
import { TG } from "@/lib/links";
import { container } from "@/components/ui-kit/styles";

export function Lab() {
  const [slide, setSlide] = useState(0);
  const current = lab[slide]!;

  return (
    <section className={`${container} py-16`}>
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
            <div className="relative glass grid aspect-video place-items-center rounded-3xl font-display text-7xl font-bold text-lime">{current.art}</div>
            <div>
              <p className="eyebrow text-muted-foreground">{current.k}</p>
              <h3 className="mt-3 text-4xl font-bold">{current.t}</h3>
              <p className="mt-4 text-muted-foreground">{current.d}</p>
              <div className="mt-8"><Pill href={TG} variant="lime">Обсудить задачу</Pill></div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
