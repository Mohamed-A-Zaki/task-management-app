// @vitest-environment jsdom
import { expect, test, vi } from "vitest";

test("requires a mount point", async () => {
  await expect(import("./main")).rejects.toThrow("Missing application root");
});

test("mounts the client into the application root", async () => {
  vi.resetModules();
  document.body.innerHTML = '<div id="root"></div>';
  await import("./main");
  await vi.waitFor(() =>
    expect(document.querySelector("#root > main")).toBeTruthy(),
  );
});
