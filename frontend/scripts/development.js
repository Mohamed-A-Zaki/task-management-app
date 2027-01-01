import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium, expect } from "@playwright/test";

// Only fixture sources are edited. The checkout and running developer stack stay untouched.
mkdirSync(".reload.local", { recursive: true });
const dir = mkdtempSync(resolve(".reload.local", "reload-"));
const project = "reload-" + randomUUID();
const roles = ["api", "worker", "realtime"];
const services = [...roles, "frontend"];
const env = {
  ...process.env,
  POSTGRES_PASSWORD: randomUUID(),
  APP_DB_PASSWORD: randomUUID(),
  REDIS_PASSWORD: randomUUID(),
  PORT: "3000",
  DEV_API_PORT: "0",
  DEV_FRONTEND_PORT: "0",
};
const override = {
  services: Object.fromEntries(
    services.map((role) => [
      role,
      {
        volumes: [
          {
            type: "bind",
            source: join(dir, role === "frontend" ? "client" : "server"),
            target: "/app/src",
            read_only: true,
          },
        ],
      },
    ]),
  ),
};
function compose(...args) {
  return execFileSync(
    "docker",
    [
      "compose",
      "-p",
      project,
      "-f",
      resolve("../compose.yaml"),
      "-f",
      "-",
      ...args,
    ],
    { input: JSON.stringify(override), encoding: "utf8", env, timeout: 600000 },
  ).trim();
}
const containerIds = () => compose("ps", "-q").split(/\r?\n/).sort();
let browser;
try {
  cpSync("../backend/src", join(dir, "server"), { recursive: true });
  cpSync("src", join(dir, "client"), { recursive: true });
  const component = join(dir, "client", "Probe.tsx");
  const probe = (value) =>
    "export default function Probe(){return <main>" + value + "</main>}";
  writeFileSync(component, probe("before"));
  writeFileSync(
    join(dir, "client", "main.tsx"),
    'import {createRoot} from "react-dom/client"; import Probe from "./Probe"; createRoot(document.getElementById("root")!).render(<Probe />);',
  );
  compose("up", "--build", "--wait", "--wait-timeout", "150");
  const ids = containerIds();
  assert.equal(ids.length, 6);
  const api = "http://" + compose("port", "api", env.PORT);
  const web = "http://" + compose("port", "frontend", "5173");
  assert.ok(
    api.startsWith("http://127.0.0.1:") && web.startsWith("http://127.0.0.1:"),
  );
  assert.equal((await globalThis.fetch(api)).status, 404);
  browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(web);
  await expect(page.locator("main")).toHaveText("before", { timeout: 30000 });
  await page.evaluate(() => {
    globalThis.document.documentElement.dataset.loaded = "original";
  });
  writeFileSync(component, probe("after"));
  await expect(page.locator("main")).toHaveText("after", { timeout: 20000 });
  await expect(page.locator("html")).toHaveAttribute("data-loaded", "original");
  const runtime = join(dir, "server", "entrypoints", "runtime.ts");
  const original = readFileSync(runtime, "utf8");
  const marker = randomUUID();
  async function waitFor(check, message) {
    const deadline = Date.now() + 90000;
    while (!check()) {
      assert.ok(Date.now() < deadline, message);
      await delay(1500);
    }
  }
  const healthy = (state) =>
    compose("ps", "--format", "{{.Health}}", "worker", "realtime")
      .split(/\r?\n/)
      .filter((value) => value === state).length === 2;

  // Simulate a runtime error after successful compilation, then repair the file.
  writeFileSync(
    runtime,
    original.replace(
      "  try {",
      "  if (role !== 'api') process.exit(1);\n  try {",
    ),
  );
  await waitFor(() => healthy("unhealthy"), "Stopped children stayed healthy");
  writeFileSync(
    runtime,
    original.replace("role + ' ready'", "role + ' " + marker + "'"),
  );
  await waitFor(() => {
    const logs = compose("logs", "--no-color", ...roles);
    return (
      roles.every((role) => logs.includes(role + " " + marker)) &&
      healthy("healthy")
    );
  }, "Not all roles recovered with edited source");
  assert.equal((await globalThis.fetch(api)).status, 404);
  assert.deepEqual(containerIds(), ids);
  console.log(
    "React HMR and all three Nest restarts passed without container replacement",
  );
} finally {
  await browser?.close();
  compose("down", "--volumes");
  rmSync(dir, { recursive: true, force: true });
}
