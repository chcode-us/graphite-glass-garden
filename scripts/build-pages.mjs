// Собирает статическую версию для GitHub Pages:
// GITHUB_PAGES=1 vite build, затем рендерит страницы в dist/client.
import { mkdir, writeFile, copyFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const base = (process.env.PAGES_BASE ?? "/graphite-glass-garden/").replace(/\/?$/, "/");
const pages = ["", "telegram-accounts"];

execSync("vite build", { stdio: "inherit", env: { ...process.env, GITHUB_PAGES: "1", PAGES_BASE: base } });

const server = await import(pathToFileURL("dist/server/server.js").href);
const handler = server.default.fetch ?? server.default;

for (const page of pages) {
  const res = await handler(new Request(`http://localhost${base}${page}`), {}, { waitUntil() {} });
  if (res.status !== 200) throw new Error(`/${page}: HTTP ${res.status}`);
  const dir = `dist/client/${page}`;
  await mkdir(dir, { recursive: true });
  await writeFile(`${dir}/index.html`, await res.text());
  console.log(`✓ ${base}${page}`);
}

// Старый адрес /accounts ведёт на каталог.
await mkdir("dist/client/accounts", { recursive: true });
await writeFile("dist/client/accounts/index.html", `<meta http-equiv="refresh" content="0;url=${base}telegram-accounts">`);
await copyFile("dist/client/index.html", "dist/client/404.html");
await writeFile("dist/client/.nojekyll", "");
process.exit(0);
