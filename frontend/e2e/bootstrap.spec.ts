import { test, expect } from "@playwright/test";

for (const locale of ["ar-EG", "en-US"]) {
  test.describe(locale, () => {
    test.use({ locale });
    test("serves the compiled client on a direct visit", async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      const base = process.env.CLIENT_URL || "http://127.0.0.1:8080";
      await page.goto(new URL("/bootstrap/check", base).href);
      await expect(page.getByRole("main")).toBeAttached();
      await expect(page.locator("script[type=module]")).toHaveAttribute(
        "src",
        /^\/assets\/.+\.js$/,
      );
      expect(errors).toEqual([]);
      expect(
        (await page.request.get(new URL("/.env", base).href)).status(),
      ).toBe(404);
    });
  });
}
