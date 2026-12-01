import { Copy } from "lucide-react";
import { Reveal } from "@/components/ui-kit/Reveal";
import { contacts } from "@/data/content";
import { trackSpotlight } from "@/lib/spotlight";
import { copyToClipboard } from "@/lib/clipboard";
import { card, container } from "@/components/ui-kit/styles";

export function Contact() {
  return (
    <section id="contact" className={`${container} py-16`}>
      <Reveal>
        <div className="relative glass overflow-hidden rounded-[2.5rem] p-8 md:p-14">
          <div className="absolute -right-24 -top-24 size-72 rounded-full bg-lime/20 blur-3xl" />
          <p className="eyebrow mb-4 text-lime">07 / Get in touch</p>
          <h2 className="text-5xl font-bold leading-[0.95] md:text-7xl">Let's make<br />something great.</h2>
          <p className="mt-4 text-lg text-muted-foreground">Есть идея? Давай обсудим.</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {contacts.map(({ I, k, v, href }) => (
              <div key={v} onMouseMove={trackSpotlight} className={`${card} flex items-center gap-4 rounded-3xl p-4`}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-lime text-background"><I className="size-5" /></span>
                  <span className="min-w-0"><span className="eyebrow block text-muted-foreground">{k}</span><span className="block truncate font-display text-lg font-bold">{v}</span></span>
                </a>
                <button aria-label={`Скопировать ${v}`} onClick={() => copyToClipboard(v)} className="tap relative glass grid size-11 shrink-0 place-items-center rounded-full hover:text-lime"><Copy className="size-4" /></button>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
