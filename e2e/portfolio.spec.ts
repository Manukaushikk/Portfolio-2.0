import { expect, test } from "@playwright/test";

test("keeps the portfolio usable without horizontal overflow across viewport sizes", async ({ page }) => {
  const pageErrors: string[] = [];
  const consoleErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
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
  expect(consoleErrors).toEqual([]);
});

test("supports mobile navigation and exposes the resume download", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");

  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(menuButton).toBeFocused();
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");

  await menuButton.click();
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
  await page.reload();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();

  const resume = page.getByRole("link", { name: "Resume" });
  await expect(resume).toHaveAttribute("href", "/pdfs/Manu_CV.pdf");
  await expect(resume).toHaveAttribute("download", "Manu_Kaushik_CV.pdf");
  const resumeResponse = await page.request.get("/pdfs/Manu_CV.pdf");
  expect(resumeResponse.ok()).toBe(true);
  expect(resumeResponse.headers()["content-type"]).toContain("application/pdf");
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

test("presents the healthcare work as an illustrative, resume-grounded case study", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 });
  await page.goto("/projects");

  for (const width of [320, 375, 390, 430, 600, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      body: document.body.scrollWidth,
      viewport: document.documentElement.clientWidth,
    }));
    expect(dimensions.body, `case study overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }

  await expect(page.getByRole("heading", { name: "US Healthcare Claims & Dispute Resolution Platform" })).toBeVisible();
  await expect(page.getByText("Illustrative sample · fictional data")).toBeVisible();
  await expect(page.getByRole("table", { name: "Fictional claim review examples" }).getByText("CLM-2084")).toBeVisible();
  await expect(page.getByText("Conceptual interface only. No production screen or patient data.")).toBeVisible();
  await expect(page.getByText("AWS Cognito · JWT · protected routes")).toBeVisible();
  await expect(page.getByText("FastAPI services for AI-assisted patient reports")).toBeVisible();
  await expect(page.getByRole("heading", { name: "AI-Powered Healthcare Management Platform" })).toBeVisible();
});

test("switches themes and handles an unknown route without console errors", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);

  await page.goto("/not-a-portfolio-section");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page).toHaveURL(/\/$/);
  expect(consoleErrors).toEqual([]);
});

test("validates contact form fields before attempting delivery", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByText("Enter your name", { exact: true })).toBeVisible();
  await expect(page.getByText("Enter your email address", { exact: true })).toBeVisible();
  await expect(page.getByText("Enter a subject", { exact: true })).toBeVisible();
  await expect(page.getByText("Enter a message", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Send message" })).toBeEnabled();
});
