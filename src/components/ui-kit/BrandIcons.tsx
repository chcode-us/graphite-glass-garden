import type { SVGProps } from "react";

// Brand marks redrawn as single-colour glyphs so they pick up the lime/graphite palette.
type Props = SVGProps<SVGSVGElement>;

export function TelegramIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.3-.2 1.6l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8L23 4.9c.3-1.4-.5-1.9-1.6-1.3ZM9.3 13.4l8.8-5.6c.4-.3.8-.1.5.2l-7.3 6.6-.3 3.2-1.7-4.4Z" />
    </svg>
  );
}

export function GithubIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

/** Glass tile with a lime glyph — the site's take on an app icon. */
export function BrandTile({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative glass grid place-items-center rounded-[28%] text-lime ${className}`}>
      <div className="absolute inset-0 rounded-[inherit] bg-lime/10" />
      {children}
      <span className="absolute -bottom-1 -right-1 rounded-full bg-gradient-lime px-1.5 font-mono text-[0.6rem] font-bold text-background">ch.</span>
    </div>
  );
}
