import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const sectionTitles = {
  about: "Clear interfaces for complicated healthcare work",
  skills: "Seven disciplines that work as one",
  projects: "From claims disputes to dinner ideas",
  experience: "From intern to software developer at Chetu",
  contact: "Let’s build something meaningful.",
} as const;

/** Fails the test on any console error, warning or uncaught exception. */
function watchConsole(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  return problems;
}

const title = (page: Page, id: keyof typeof sectionTitles) => page.getByRole("heading", { level: 2, name: sectionTitles[id] });

test.describe("content", () => {
  test("introduces Manu with the resume, work and profile links", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("#top");
    await expect(hero.getByRole("heading", { level: 1, name: "Manu Kaushik" })).toBeVisible();
    await expect(hero.getByText("Frontend Developer | React.js | Next.js | TypeScript")).toBeVisible();
    await expect(hero.getByText("Engineering digital experiences with precision.")).toBeVisible();
    await expect(hero.getByRole("link", { name: "View My Work" })).toHaveAttribute("href", "/projects");
    await expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://www.linkedin.com/in/manukaushikk/");
    await expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/Manukaushikk");
    await expect(page.getByText(/3\+ years/)).toHaveCount(0);
  });

  test("downloads the resume", async ({ page }) => {
    await page.goto("/");
    const download = page.waitForEvent("download");
    await page.locator("#top").getByRole("link", { name: "Download Resume" }).click();
    expect((await download).suggestedFilename()).toBe("Manu_Kaushik_CV.pdf");
    const response = await page.request.get("/pdfs/Manu_CV.pdf");
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });

  test("links to real demos and code, and says why client work has none", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("link", { name: "Live site: Mkaushik Coffee House" })).toHaveAttribute("href", "https://mkaushik-coffee-house.vercel.app");
    await expect(page.getByRole("link", { name: "Code: Mkaushik Coffee House on GitHub" })).toHaveAttribute("href", "https://github.com/Manukaushikk/mkaushik-coffee-house");
    await expect(page.getByRole("link", { name: "Live site: VeggieBites" })).toHaveAttribute("href", "https://recipe-finder-dun-nu.vercel.app/");
    await expect(page.getByRole("link", { name: "Code: VeggieBites on GitHub" })).toHaveAttribute("href", "https://github.com/Manukaushikk/Recipe-Finder");
    await expect(page.getByRole("link", { name: "Live site: Weather App" })).toHaveAttribute("href", "https://weather-app-tau-six-15.vercel.app/");
    await expect(page.getByRole("link", { name: "Code: Weather App on GitHub" })).toHaveAttribute("href", "https://github.com/Manukaushikk/Weather-App-2.0");
    await expect(page.getByText(/private client work/)).toBeVisible();
  });

  test("lists every project once and in order", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.locator("#projects h3")).toHaveText([
      "US Healthcare Claims & Dispute Resolution Platform",
      "AI-Powered Healthcare Management Platform",
      "Mkaushik Coffee House",
      "VeggieBites",
      "Weather App",
    ]);
  });

  test("closes with direct contact links and no form", async ({ page }) => {
    await page.goto("/contact");
    const closing = page.locator("#contact");
    await expect(title(page, "contact")).toBeVisible();
    await expect(closing.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:manurwr15@gmail.com");
    await expect(closing.getByRole("link", { name: "LinkedIn" })).toBeVisible();
    await expect(closing.getByRole("link", { name: "GitHub" })).toBeVisible();
    await expect(closing.getByRole("link", { name: "Download Resume" })).toBeVisible();
    await expect(page.locator("form, textarea, input:not([type=radio])")).toHaveCount(0);
  });

  test("loads every image", async ({ page }) => {
    await page.goto("/");
    for (const image of await page.locator("img").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
    }
  });
});

test.describe("navigation", () => {
  test("uses clean addresses from the desktop rail and marks the current section", async ({ page }) => {
    await page.goto("/");
    const rail = page.getByRole("navigation", { name: "Sections" });
    for (const [label, id] of [["Projects", "projects"], ["About", "about"], ["Contact", "contact"]] as const) {
      await rail.getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`/${id}$`));
      await expect(title(page, id)).toBeInViewport();
      await expect(rail.getByRole("link", { name: label })).toHaveAttribute("aria-current", "location");
    }
    await page.goBack();
    await expect(page).toHaveURL(/\/about$/);
    await expect(title(page, "about")).toBeInViewport();
  });

  test("opens every section directly and after a reload", async ({ page }) => {
    for (const id of Object.keys(sectionTitles) as (keyof typeof sectionTitles)[]) {
      await page.goto(`/${id}`);
      await expect(title(page, id)).toBeInViewport();
    }
    await page.reload();
    await expect(title(page, "contact")).toBeInViewport();
  });

  test("redirects hash links and retired addresses", async ({ page }) => {
    for (const [from, to] of [["/#skills", "/skills"], ["/approach", "/about"], ["/education", "/experience"]]) {
      await page.goto(from);
      await expect(page).toHaveURL(new RegExp(`${to}$`));
    }
  });

  test("works from the mobile menu, which closes on Escape and returns focus", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open menu" });
    const menu = page.getByRole("dialog", { name: "Menu" });
    await open.click();
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(open).toBeFocused();

    await open.click();
    await menu.getByRole("link", { name: "Experience" }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/experience$/);
    await expect(title(page, "experience")).toBeInViewport();
  });

  test("gives phone users controls of at least 44 by 44 pixels", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const small = await page.locator("button:visible, a:visible").evaluateAll((controls) => controls
      .filter((control) => !control.classList.contains("skip-link") && control.getBoundingClientRect().height < 44)
      .map((control) => control.textContent));
    expect(small).toEqual([]);
  });

  test("lets keyboard users skip to the content", async ({ page, browserName }) => {
    await page.goto("/");
    // On a Mac, Safari reaches buttons and links with Option+Tab unless the visitor changes a setting.
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(page.getByRole("button", { name: "Skip to content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
  });

  test("shows a helpful page for an unknown address", async ({ page }) => {
    const problems = watchConsole(page);
    await page.goto("/not-a-page");
    await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(problems).toEqual([]);
  });
});

test.describe("skills", () => {
  test("moves between disciplines by pointer, arrow keys and connections", async ({ page }) => {
    await page.goto("/skills");
    const panel = page.getByRole("tabpanel");
    await page.getByRole("tab", { name: "API Integration" }).click();
    await expect(panel.getByText("GraphQL", { exact: true })).toBeVisible();

    await page.keyboard.press("ArrowDown");
    await expect(page.getByRole("tab", { name: "Authentication and Security" })).toBeFocused();
    await expect(panel.getByText("AWS Cognito")).toBeVisible();
    await expect(panel.getByText("RBAC")).toBeVisible();

    await panel.getByRole("button", { name: "Frontend Engineering" }).click();
    await expect(page.getByRole("tab", { name: "Frontend Engineering" })).toHaveAttribute("aria-selected", "true");
  });
});

test.describe("themes", () => {
  for (const scheme of ["light", "dark"] as const) {
    test(`follows a ${scheme} system on the first visit`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto("/");
      await expect(page.locator("body")).toHaveCSS("background-color", scheme === "dark" ? "rgb(17, 23, 21)" : "rgb(244, 242, 236)");
      await expect(page.getByRole("radio", { name: `${scheme === "dark" ? "Dark" : "Light"} theme` })).toBeChecked();
    });

    test(`has no accessibility violations in the ${scheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto("/");
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }

  test("switches by keyboard, persists, and applies before first paint", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    await page.getByRole("radio", { name: "Light theme" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("html")).toHaveClass(/dark/);

    // Record the class as the body first appears, before React has run.
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.body) return;
        document.documentElement.dataset.firstPaint = document.documentElement.className;
        observer.disconnect();
      }).observe(document, { childList: true, subtree: true });
    });
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-first-paint", /dark/);
    await expect(page.getByRole("radio", { name: "Dark theme" })).toBeChecked();
  });

  test("changes every colour at once when motion is reduced", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    // Even a very short transition makes nested text wait for its parents, so the new colour would trickle down the page.
    const transitions = await page.getByRole("radio", { name: "Dark theme" }).evaluate((radio: HTMLInputElement) => {
      radio.click();
      return document.getAnimations().filter((animation) => animation instanceof CSSTransition).length;
    });
    await expect(page.locator("html")).toHaveClass(/dark/);
    expect(transitions).toBe(0);
  });

  test("fetches only the hero image of the saved theme, even when the system prefers the other", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    const heroImages: string[] = [];
    page.on("request", (request) => {
      const name = request.resourceType() === "image" && /top-(light|dark)/.exec(request.url())?.[0];
      if (name) heroImages.push(name);
    });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(new Set(heroImages)).toEqual(new Set(["top-dark"]));
  });

  test("shows project screens in the matching theme", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/projects");
    const screen = page.getByRole("img", { name: /VeggieBites recipe list/ });
    await expect(screen).toHaveAttribute("src", /light/);
    const coffeeHouse = page.getByRole("img", { name: /^Mkaushik Coffee House/ });
    await expect(coffeeHouse).toHaveAttribute("src", /light/);
    await expect(coffeeHouse).toHaveAccessibleName(/iced pearl coffee/);
    await page.getByTitle("Dark theme").click();
    await expect(screen).toHaveAttribute("src", /dark/);
    await expect(coffeeHouse).toHaveAttribute("src", /dark/);
    await expect(coffeeHouse).toHaveAccessibleName(/café de olla/);
  });
});

test("fits every screen from 320 to 2560 pixels wide", async ({ page }) => {
  const problems = watchConsole(page);
  await page.goto("/");
  for (const width of [320, 375, 430, 600, 768, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const findOverflow = () => page.evaluate(() => {
      const limit = document.documentElement.clientWidth + 1;
      return [...document.querySelectorAll("main :is(h1, h2, h3, p, a, button, dd, dt, li, figcaption)")]
        .filter((element) => !element.closest("[role=tablist]") && element.getBoundingClientRect().right > limit)
        .map((element) => element.textContent);
    });
    await expect.poll(findOverflow, { message: `at ${width}px` }).toEqual([]);
  }
  expect(problems).toEqual([]);
});

test.describe("motion", () => {
  test("keeps still images and no canvas when motion is reduced", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("[data-stage=top] img")).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("builds the live structure, keeps it across navigation and recolours it with the theme", async ({ page }) => {
    test.slow(); // Test browsers draw the 3D scene without a graphics card.
    await page.emulateMedia({ reducedMotion: "no-preference", colorScheme: "light" });
    const problems = watchConsole(page);
    await page.goto("/");
    await expect(page.locator(".structure-layer")).toHaveAttribute("data-live", "true", { timeout: 20_000 });
    await page.locator("canvas").evaluate((canvas) => { canvas.dataset.original = "yes"; });

    // A click, not check(): the new state arrives inside an animated view transition.
    await page.getByTitle("Dark theme").click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByRole("navigation", { name: "Sections" }).getByRole("link", { name: "About" }).click();
    await expect(title(page, "about")).toBeInViewport();
    await expect(page.locator("canvas")).toHaveAttribute("data-original", "yes");
    // Notes about the graphics driver, not faults: stalls in software rendering, and how Firefox filters shadows.
    expect(problems.filter((problem) => !/GPU stall|Depth texture comparison/.test(problem))).toEqual([]);
  });
});
