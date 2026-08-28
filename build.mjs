import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist/.openai", { recursive: true });
mkdirSync("dist/assets/assets", { recursive: true });
mkdirSync("dist/server", { recursive: true });
cpSync("index.html", "dist/assets/index.html");
cpSync("styles.css", "dist/assets/styles.css");
cpSync("script.js", "dist/assets/script.js");
cpSync("assets", "dist/assets/assets", { recursive: true });
cpSync(".openai/hosting.json", "dist/.openai/hosting.json");
writeFileSync(
  "dist/server/index.js",
  "export default { fetch(request, env) { return env.ASSETS.fetch(request); } };\n",
);
