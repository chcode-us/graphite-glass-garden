// @lovable.dev/vite-tanstack-config already includes the usual plugins — do NOT add them manually.
// Never set ssr.external or resolve.external, never add compression plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// `npm run build:pages` — статическая сборка под GitHub Pages.
const pages = process.env["GITHUB_PAGES"] === "1";
const base = process.env["PAGES_BASE"] ?? "/graphite-glass-garden/";

export default defineConfig({
  vite: pages ? { base } : {},
  nitro: pages ? false : undefined,
  tanstackStart: {
    server: { entry: "server" },
  },
});
