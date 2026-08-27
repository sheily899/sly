import { cpSync, mkdirSync, writeFileSync } from "node:fs";

mkdirSync("dist/.openai", { recursive: true });
mkdirSync("dist/server", { recursive: true });
cpSync("index.html", "dist/index.html");
cpSync("styles.css", "dist/styles.css");
cpSync("script.js", "dist/script.js");
cpSync("assets", "dist/assets", { recursive: true });
cpSync(".openai/hosting.json", "dist/.openai/hosting.json");
writeFileSync(
  "dist/server/index.js",
  "export default { fetch(request, env) { return env.ASSETS.fetch(request); } };\n",
);
