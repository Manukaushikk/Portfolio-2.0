import { expect, test } from "@playwright/test";

test("keeps the portfolio usable without horizontal overflow across viewport sizes", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto("/");
  const heroHeading = page.getByRole("heading", { level: 1 });
  await expect(heroHeading).toBeVisible();
  await expect(heroHeading).toBeInViewport();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  for (const width of [320, 375, 430, 600, 768, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => ({
      body: document.body.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(documentWidth.body, `body overflows at ${width}px`).toBeLessThanOrEqual(documentWidth.viewport);
  }

  expect(pageErrors).toEqual([]);
});

test("supports mobile navigation and exposes the resume download", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Projects" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page).not.toHaveURL(/#/);

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goto("/experience");
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(page).not.toHaveURL(/#/);

  const resume = page.getByRole("link", { name: "Resume" });
  await expect(resume).toHaveAttribute("href", "/pdfs/Manu_CV.pdf");
  await expect(resume).toHaveAttribute("download", "Manu_Kaushik_CV.pdf");
});

test("lets keyboard users skip navigation and reach the page content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/$/);
  await expect(page).not.toHaveURL(/#/);
});

test("exposes the professional profile links and working project destinations", async ({ page }) => {
  await page.goto("/");
  const github = page.getByRole("link", { name: "GitHub" });
  await expect(github).toHaveAttribute("href", "https://github.com/Manukaushikk");
  await expect(github).toHaveAttribute("rel", "noreferrer");

  const veggieBites = page.getByRole("article").filter({ has: page.getByRole("heading", { name: "VeggieBites" }) });
  const liveDemo = veggieBites.getByRole("link", { name: "Live demo" });
  await expect(liveDemo).toHaveAttribute("href", "https://recipe-finder-dun-nu.vercel.app/");
  await expect(liveDemo).toHaveAttribute("target", "_blank");

  await page.getByRole("heading", { name: "Keep the layers clear." }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("img", { name: "An application interface separating into four layers" })).toBeVisible();
});
