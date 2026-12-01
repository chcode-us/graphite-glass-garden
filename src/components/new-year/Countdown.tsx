import type { timeLeft } from "@/lib/new-year";

type Left = ReturnType<typeof timeLeft> | null;

export function Countdown({ left }: { left: Left }) {
  const units = [
    [left?.days, "дней"],
    [left?.hours, "часов"],
    [left?.minutes, "минут"],
    [left?.seconds, "секунд"],
  ] as const;

  return (
    <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
      <div>
        <p className="eyebrow mb-4 text-lime">chcode / new year event</p>
        <h2 className="text-4xl font-bold leading-none md:text-6xl">До поздравления осталось</h2>
        <p className="mt-5 max-w-sm text-muted-foreground">Общее новогоднее поздравление от chcode. откроется для всех посетителей одновременно.</p>
        <p className="eyebrow mt-6 text-muted-foreground">12 декабря 2026 · 23:59 · Самара (UTC+4)</p>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {units.map(([value, label]) => (
          <div key={label} className="relative glass rounded-2xl p-4 text-center">
            {/* key on value replays the rise animation on every tick */}
            <div key={value} className="animate-rise font-display text-3xl font-bold tabular-nums md:text-5xl">
              {value === undefined ? "--" : String(value).padStart(2, "0")}
            </div>
            <div className="eyebrow mt-1 text-[0.6rem] text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
