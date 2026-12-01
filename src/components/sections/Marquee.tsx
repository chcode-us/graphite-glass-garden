

export function Marquee() {
  return (
    <div className="relative glass overflow-hidden py-5">
      <div className="flex w-max animate-marquee gap-10 font-display text-2xl font-bold md:text-3xl">
        {Array.from({ length: 2 }).flatMap((_, k) => ["Build something meaningful", "Think different", "Create digital experiences", "Always learning"].map((t) => (
          <span key={k + t} className="flex items-center gap-10"><span className="text-lime">✳</span>{t}</span>
        )))}
      </div>
    </div>
  );
}
