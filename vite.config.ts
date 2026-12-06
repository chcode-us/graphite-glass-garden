// @lovable.dev/vite-tanstack-config already includes the usual plugins — do NOT add them manually.
// Never set ssr.external or resolve.external, never add compression plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// `GITHUB_PAGES=1 npm run build` — статическая сборка под GitHub Pages.
const pages = process.env["GITHUB_PAGES"] === "1";
const base = process.env["PAGES_BASE"] ?? "/chcode-portfolio/";

export default defineConfig({
  vite: pages ? { base } : {},
  tanstackStart: {
    server: { entry: "server" },
  },
});
