import type { MouseEvent } from "react";

// Feeds cursor coords to the `spotlight` utility. Writes CSS vars directly,
// so hovering never triggers a React render.
export function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
