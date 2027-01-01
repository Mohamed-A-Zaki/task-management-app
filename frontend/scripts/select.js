import { existsSync } from "node:fs";
import { resolve, relative } from "node:path";
import { spawnSync } from "node:child_process";

const [, , mode, ...values] = process.argv;
function covered(value) {
  if (mode === "feature") return value === "FEAT-063";
  if (!value.trim()) return false;
  const path = value.replaceAll("\\", "/");
  const developmentPaths = [
    "compose.yaml",
    ".env.example",
    "backend/Dockerfile.dev",
    "frontend/Dockerfile.dev",
    "frontend/vite.config.ts",
    "frontend/scripts",
    "frontend/scripts/development.js",
    "frontend/scripts/select.js",
    "backend/scripts/select.js",
    ".github/workflows/frontend.yml",
    "frontend/README.md",
  ];
  if (developmentPaths.includes(path.replace(/\/$/, "")))
    return existsSync(resolve("..", path));
  const absolute = resolve(
    /^(frontend(?:\/|$)|\.github\/|compose\.prod\.yaml$|\.env\.example$)/.test(
      path,
    )
      ? ".."
      : ".",
    path,
  );
  const file = relative(".", absolute).replaceAll("\\", "/");
  return (
    existsSync(absolute) &&
    (file === "" ||
      /^(src|scripts|e2e)(\/|$)/.test(file) ||
      [
        "../compose.prod.yaml",
        "../.env.example",
        "../.github/workflows",
        "../.github/workflows/frontend.yml",
        "Dockerfile",
        "Caddyfile",
        ".dockerignore",
        "package.json",
        "package-lock.json",
        "index.html",
        "eslint.config.js",
        "commitlint.config.js",
        "vite.config.ts",
        "tsconfig.json",
        "tsconfig.node.json",
        "tsconfig.app.json",
      ].includes(file))
  );
}
if (!values.length || !values.every(covered)) {
  console.error(
    "Expected a nonempty selection covered by the foundation tests.",
  );
  process.exit(1);
}
process.exit(
  spawnSync(
    process.execPath,
    ["node_modules/vitest/vitest.mjs", "run", "src/main.test.tsx"],
    { stdio: "inherit" },
  ).status ?? 1,
);
