/**
 * Smoke, SEO and accessibility checks for every public page.
 * - page loads, has exactly one H1, a title and a meta description
 * - no console errors
 * - axe-core finds no WCAG 2.2 AA violations
 * - no client names from other projects appear (content rule)
 */
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/services",
  "/services/mobile-app-development",
  "/services/saas-development",
  "/services/business-automation",
  "/services/ai-integration",
  "/industries",
  "/industries/healthcare",
  "/industries/retail",
  "/industries/education",
  "/industries/delivery-logistics",
  "/how-we-work",
  "/about",
  "/contact",
  "/articles",
  "/articles/why-software-projects-fail-before-coding",
  "/articles/why-ai-pilots-fail",
  "/articles/cost-of-failed-deliveries",
  "/articles/healthcare-software-privacy-by-design",
  "/privacy",
  "/terms",
];

// Names from other agency projects that must never appear on this site.
const forbidden = [/clar[a]?vida/i, /overeasy/i];

for (const route of routes) {
  test(`page ${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    expect((await page.title()).length).toBeGreaterThan(5);
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc && desc.length).toBeTruthy();
    expect((desc ?? "").length).toBeLessThanOrEqual(160);
    const text = await page.locator("body").innerText();
    for (const f of forbidden) expect(text).not.toMatch(f);
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("navigation reaches every service and industry page", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByText("Menu", { exact: true }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Healthcare" }).click();
  } else {
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Industries" }).hover();
    await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: /Healthcare/ }).click();
  }
  await expect(page).toHaveURL(/\/industries\/healthcare$/);
  await expect(page.locator("h1")).toContainText("Healthcare software development");
});

test("FAQ answers open and structured data is valid JSON", async ({ page }) => {
  await page.goto("/services/ai-integration");
  const q = page.getByText("Is our data used to train AI models?");
  await q.click();
  await expect(page.getByText(/not used for training/)).toBeVisible();
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((b) => [JSON.parse(b)].flat().map((x: { "@type": string }) => x["@type"]));
  expect(types).toEqual(expect.arrayContaining(["Organization", "Service", "BreadcrumbList", "FAQPage"]));
});

test("SEO files are served", async ({ request }) => {
  for (const path of ["/robots.txt", "/sitemap.xml", "/llms.txt", "/opengraph-image", "/icon.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<url>/g)?.length).toBe(21);
});

test("every statistic links to a source", async ({ page }) => {
  await page.goto("/");
  const figures = page.locator("figure:has(figcaption a)");
  expect(await figures.count()).toBeGreaterThanOrEqual(4);
  for (const href of await page.locator("figcaption a").evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
    expect(href).toMatch(/^https:\/\//);
  }
});

test("articles render with Article structured data", async ({ page }) => {
  await page.goto("/articles/why-ai-pilots-fail");
  await expect(page.locator(".article h2").first()).toBeVisible();
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((b) => [JSON.parse(b)].flat().map((x: { "@type": string }) => x["@type"]));
  expect(types).toContain("Article");
});

test("security headers are set", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});
