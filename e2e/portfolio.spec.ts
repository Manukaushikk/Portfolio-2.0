import { expect, test } from "@playwright/test";

test("filters project work and opens and closes the healthcare case study dialog", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: "US Healthcare Claims & Dispute Resolution Platform" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "VeggieBites" })).toBeVisible();

  await page.getByRole("button", { name: "Personal" }).click();
  await expect(page.getByRole("button", { name: "Personal" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "VeggieBites" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "US Healthcare Claims & Dispute Resolution Platform" })).toHaveCount(0);

  await page.getByRole("button", { name: "Healthcare" }).click();
  await expect(page.getByRole("heading", { name: "US Healthcare Claims & Dispute Resolution Platform" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "VeggieBites" })).toHaveCount(0);
  await page.getByRole("button", { name: "Read the case study" }).click();
  const dialog = page.getByRole("dialog", { name: "US Healthcare Claims & Dispute Resolution Platform" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Illustrative sample · fictional data")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Read the case study" }).click();
  await dialog.getByRole("button", { name: "Close case study" }).click();
  await expect(dialog).toBeHidden();
});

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

  const bar = page.getByRole("navigation", { name: "Mobile" });
  await expect(bar).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
  await bar.getByRole("button", { name: "More" }).click();
  const sheet = page.getByRole("dialog", { name: "More" });
  await expect(sheet.getByRole("link", { name: "Experience" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();

  await bar.getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page).not.toHaveURL(/#/);

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/projects$/);
  await page.goto("/experience");
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: "The work" })).toBeVisible();
  await page.goto("/skills");
  await expect(page.getByRole("heading", { name: "Technical range" })).toBeVisible();
  await expect(page).not.toHaveURL(/#/);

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

  await page.getByRole("heading", { name: "Interfaces connect people to systems." }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("img", { name: "Frontend technology connection graph" })).toBeVisible();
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
  await page.getByRole("button", { name: "Read the case study" }).click();
  const dialog = page.getByRole("dialog", { name: "US Healthcare Claims & Dispute Resolution Platform" });
  await expect(dialog.getByText("Illustrative sample · fictional data")).toBeVisible();
  await expect(dialog.getByRole("table", { name: "Fictional claim review examples" }).getByText("CLM-2084")).toBeVisible();
  await expect(dialog.getByText("Conceptual interface only. No production screen or patient data.")).toBeVisible();
  await expect(dialog.getByText("AWS Cognito · JWT · protected routes")).toBeVisible();
  await expect(dialog.getByText("FastAPI services for AI-assisted patient reports")).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "AI-Powered Healthcare Management Platform" })).toBeVisible();
});

test("switches themes and handles an unknown route without console errors", async ({ page }) => {
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("switch", { name: "Night mode" }).click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.evaluate(() => localStorage.removeItem("theme"));
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);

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

test("copies the contact email and completes a contact submission against a mocked provider", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Email address copied to clipboard" })).toBeAttached();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("manurwr15@gmail.com");
  await expect(page.getByRole("link", { name: "manurwr15@gmail.com" })).toHaveAttribute("href", "mailto:manurwr15@gmail.com");

  let deliveryCalls = 0;
  await page.route("**/api/contact", async (route) => {
    deliveryCalls += 1;
    await route.fulfill({ status: 200, body: "OK" });
  });
  await page.getByRole("textbox", { name: "Full name" }).fill("Manu Kaushik");
  await page.getByRole("textbox", { name: "Email" }).fill("recruiter@example.com");
  await page.getByRole("textbox", { name: "Subject" }).fill("Frontend role");
  await page.getByRole("textbox", { name: "Message" }).fill("I would like to discuss a frontend opportunity.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Message sent. Thank you, I'll get back to you soon.")).toBeVisible();
  expect(deliveryCalls).toBe(1);
});

test("expands the sidebar, folds projects and searches from the keyboard", async ({ page }) => {
  await page.goto("/");
  const sidebar = page.getByRole("navigation", { name: "Main" });
  await expect.poll(async () => (await sidebar.boundingBox())?.width).toBe(76);
  await sidebar.getByRole("link", { name: "About" }).hover();
  await expect(page.getByRole("tooltip")).toHaveText("About");

  await sidebar.getByRole("button", { name: "Expand sidebar" }).click();
  await expect.poll(async () => Math.round((await sidebar.boundingBox())?.width ?? 0)).toBe(264);
  await expect(sidebar.getByText("@manukaushikkkkk")).toBeVisible();

  const projects = sidebar.getByRole("button", { name: "Projects, 4" });
  await projects.click();
  await expect(sidebar.getByRole("link", { name: "UI Experiments" })).toBeVisible();
  await expect(page).toHaveURL(/\/projects$/);
  await projects.click();
  await expect(sidebar.getByRole("link", { name: "UI Experiments" })).toBeHidden();

  await sidebar.getByRole("button", { name: "Collapse sidebar" }).click();
  await page.keyboard.press("ControlOrMeta+k");
  const search = sidebar.getByRole("searchbox", { name: "Search navigation" });
  await expect(search).toBeFocused();
  await search.fill("exper");
  await expect(sidebar.getByRole("link", { name: "About" })).toBeHidden();
  await search.press("Enter");
  await expect(page).toHaveURL(/\/experience$/);
});

test("opens the messages panel from Contact and returns focus", async ({ page }) => {
  await page.goto("/");
  const contact = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: /^Contact/ });
  await expect(contact).toHaveAccessibleName("Contact, 3 unread");
  await contact.click();
  const panel = page.getByRole("dialog", { name: "Messages" });
  await expect(panel.getByRole("listitem")).toHaveCount(3);
  await expect(panel.getByRole("button", { name: "Back to navigation" })).toBeFocused();
  await panel.getByRole("button", { name: "Back to navigation" }).click();
  await expect(panel).toBeHidden();
  await expect(contact).toBeFocused();
  await expect(contact).toHaveAccessibleName("Contact");

  await contact.click();
  await panel.getByRole("link", { name: "Write a message" }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test("shows loading, then an error and no success when the contact API fails", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  let release = () => {};
  const held = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/api/contact", async (route) => {
    await held;
    await route.fulfill({ status: 503, contentType: "application/json", body: '{"error":"Email delivery is not configured"}' });
  });

  await page.goto("/contact");
  await page.getByRole("textbox", { name: "Full name" }).fill("Jane Doe");
  await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
  await page.getByRole("textbox", { name: "Subject" }).fill("Frontend role");
  await page.getByRole("textbox", { name: "Message" }).fill("I would like to discuss a role.");
  await page.getByRole("button", { name: "Send message" }).click();

  const form = page.getByRole("form", { name: "Send a message" });
  await expect(form).toHaveAttribute("aria-busy", "true");
  release();
  await expect(page.getByRole("alert")).toContainText("could not be sent");
  await expect(page.getByText(/Message sent/)).toHaveCount(0);
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("I would like to discuss a role.");
  await expect(page.getByRole("button", { name: "Open in email app" })
    .or(page.getByRole("link", { name: "Open in email app" }))).toBeVisible();
  expect(pageErrors).toEqual([]);
});

for (const viewport of [{ width: 375, height: 812 }, { width: 1280, height: 900 }]) {
  test(`sends once and resets the contact form at ${viewport.width}px`, async ({ page }) => {
    let requests = 0;
    let release = () => {};
    const held = new Promise<void>((resolve) => { release = resolve; });
    await page.route("**/api/contact", async (route) => {
      requests += 1;
      await held;
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });

    await page.setViewportSize(viewport);
    await page.goto("/contact");
    const name = page.getByRole("textbox", { name: "Full name" });
    await name.fill("Jane Doe");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page.getByRole("textbox", { name: "Subject" }).fill("Frontend role");
    await page.getByRole("textbox", { name: "Message" }).fill("I would like to discuss a role.");
    await page.getByRole("button", { name: "Send message" }).dblclick();

    const form = page.getByRole("form", { name: "Send a message" });
    await expect(form).toHaveAttribute("aria-busy", "true");
    await name.press("Enter");
    await expect(page.getByText(/Message sent/)).toHaveCount(0);
    release();

    await expect(page.getByText(/Message sent/)).toBeVisible();
    expect(requests).toBe(1);
    await page.getByRole("button", { name: "Send another message" }).click();
    await expect(name).toHaveValue("");
    await expect(name).toBeFocused();
    const overflow = await page.evaluate(() => document.body.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
