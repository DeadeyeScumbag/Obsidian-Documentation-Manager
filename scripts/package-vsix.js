const { execFileSync } = require("node:child_process");
const { mkdirSync, readFileSync } = require("node:fs");
const path = require("node:path");

const packageJson = JSON.parse(
  readFileSync(path.join(__dirname, "..", "package.json"), "utf8")
);

mkdirSync(path.join(__dirname, "..", "dist"), { recursive: true });

execFileSync(
  "npx",
  [
    "--no-install",
    "vsce",
    "package",
    "--out",
    `dist/${packageJson.name}-${packageJson.version}.vsix`,
  ],
  { cwd: path.join(__dirname, ".."), stdio: "inherit" }
);
