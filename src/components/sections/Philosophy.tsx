import { Reveal } from "@/components/ui-kit/Reveal";
import { container } from "@/components/ui-kit/styles";

export function Philosophy() {
  return (
    <section className={`${container} py-24 text-center`}>
      <Reveal>
        <p className="eyebrow text-muted-foreground">The philosophy</p>
        <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-[0.95] md:text-7xl">Great things are built from <span className="text-gradient">curiosity.</span></h2>
        <p className="mx-auto mt-8 max-w-xl text-muted-foreground">Не бояться пробовать. Не останавливаться на первом варианте. Учиться на каждом проекте, замечать детали и делать следующий результат немного лучше предыдущего.</p>
      </Reveal>
    </section>
  );
}
