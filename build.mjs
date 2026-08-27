import { cpSync, mkdirSync } from "node:fs";

mkdirSync("dist/.openai", { recursive: true });
cpSync("index.html", "dist/index.html");
cpSync("styles.css", "dist/styles.css");
cpSync("script.js", "dist/script.js");
cpSync("assets", "dist/assets", { recursive: true });
cpSync(".openai/hosting.json", "dist/.openai/hosting.json");
