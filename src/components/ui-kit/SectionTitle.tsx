type Props = { n: string; title: string; accent: string; text?: string };

export function SectionTitle({ n, title, accent, text }: Props) {
  return (
    <div className="mb-12 grid gap-6 md:grid-cols-[1fr_minmax(0,380px)] md:items-end">
      <div>
        <p className="eyebrow mb-4 text-muted-foreground">{n}</p>
        <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">
          {title} <span className="text-muted-foreground">{accent}</span>
        </h2>
      </div>
      {text && <p className="text-muted-foreground">{text}</p>}
    </div>
  );
}
