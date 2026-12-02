import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PAGES = [
  "/",
  "/features",
  "/pricing",
  "/download",
  "/about",
  "/placement-test",
  "/blog/cefr-levels-explained",
  "/compare/duolingo-alternative",
];

for (const path of PAGES) {
  test(`${path || "/"} has no automatically-detectable accessibility violations`, async ({
    page,
  }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test(`${path || "/"} loads without console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(path);
    expect(errors).toEqual([]);
  });
}

test("primary CTA on every page points to the live web app", async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const cta = page.getByRole("link", { name: /start learning free/i }).first();
    await expect(cta).toHaveAttribute(
      "href",
      /^https:\/\/learnwithalphonso\.com\/welcome\?utm_source=site&/,
    );
  }
});

test("the home page offers the iPhone beta through the approved TestFlight link", async ({
  page,
}) => {
  await page.goto("/");
  const beta = page.getByRole("link", { name: /join the iphone beta/i }).first();
  await expect(beta).toHaveAttribute("href", "https://testflight.apple.com/join/AVAgvB3y");
});

test.describe("phone width", () => {
  test.use({ viewport: { width: 375, height: 812 } });
  for (const path of PAGES) {
    test(`${path} does not scroll sideways`, async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("dark mode (the site follows the visitor's setting)", () => {
  test.use({ colorScheme: "dark" });
  for (const path of ["/", "/pricing", "/download"]) {
    test(`${path} has no accessibility violations in dark mode`, async ({ page }) => {
      await page.goto(path);
      const bg = await page.evaluate(
        () => getComputedStyle(document.querySelector(".site")!).backgroundColor,
      );
      expect(bg).not.toBe("rgb(251, 246, 236)");
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});

test.describe("phone menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  test("opens, lists the pages, and closes with Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("#site-menu");
    await expect(menu.getByRole("link", { name: "Pricing" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
  });

  test("keeps focus in the menu while open and gives it back to the burger", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.locator("#site-menu");
    await expect(menu.getByRole("link", { name: "Features" })).toBeFocused();
    await expect(page.locator("#main-content")).toHaveAttribute("inert", "");
    for (let i = 0; i < 10; i++) await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => !document.activeElement?.closest("#main-content, .foot")),
    ).toBe(true);
    await page.getByRole("button", { name: "Close menu" }).focus();
    await page.keyboard.press("Escape");
    await expect(page.locator("#main-content")).not.toHaveAttribute("inert", "");
    await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
  });
});

test("every page names its own canonical URL and share URL", async ({ page }) => {
  for (const path of ["/pricing", "/blog/cefr-levels-explained"]) {
    await page.goto(path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toBe(`https://get.learnwithalphonso.com${path}`);
    expect(await page.locator('meta[property="og:url"]').getAttribute("content")).toBe(canonical);
  }
});

test("llms.txt is built from the app facts", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.ok()).toBe(true);
  const text = await res.text();
  const { APP_FACTS } = await import("../lib/app-facts.generated");
  expect(text).toContain(
    `${(Math.floor(APP_FACTS.totals.lessons / 100) * 100).toLocaleString("en-US")}+ lessons`,
  );
  expect(text).not.toContain(`${APP_FACTS.totals.lessons.toLocaleString("en-US")} lessons`);
  expect(text).toContain("https://testflight.apple.com/join/AVAgvB3y");
});
