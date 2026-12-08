import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("desktop page shows resume content, featured project, and GitHub activity", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && /hydrat|didn.t match/i.test(message.text()))
      errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Prince Barachiel Malonzo");
  await expect(page.locator(".portrait-image")).toBeVisible();

  const experience = page.locator("#experience");
  await expect(experience.getByText("May 2026 – December 2026")).toBeVisible();
  await expect(
    experience.getByRole("heading", { name: "Junior Full Stack Developer", exact: true }),
  ).toBeVisible();
  await expect(experience.getByText("December 2025 – April 2026")).toBeVisible();
  await expect(experience.getByText("Led 17 interns", { exact: false })).toBeVisible();
  await expect(experience.getByText("February 2026 – Present")).toBeVisible();

  await expect(page.locator(".hero-role")).toHaveText(
    /Full Stack Developer.*Quality Assurance.*Project Manager/,
  );
  await expect(page.locator(".highlights")).toContainText("Led 17 interns");
  await expect(page.locator(".highlights")).toContainText("800-hour internship");
  await expect(page.locator(".highlights")).toContainText("Junior Full Stack Developer");

  const projects = page.locator("#projects article");
  await expect(projects).toHaveCount(2);
  for (const [name, url] of [
    ["ImmaCare", "https://immacare.site/"],
    ["CondoEase", "https://www.condoease.site/"],
  ]) {
    const project = projects.filter({ has: page.getByRole("heading", { name: new RegExp(name) }) });
    const live = project.getByRole("link", { name: "Visit live site" });
    await expect(live).toHaveAttribute("href", url);
    await expect(live).toHaveAttribute("rel", "noopener noreferrer");
    await expect(
      project.getByRole("link", { name: `Request mobile app for ${name}` }),
    ).toHaveAttribute("href", "#contact");
    await project.scrollIntoViewIfNeeded();
    await expect(project.locator("img")).not.toHaveJSProperty("naturalWidth", 0);
  }
  for (const technology of ["Next.js", "Tailwind CSS", "TypeScript", "MongoDB", "Express.js"]) {
    await expect(projects.first().getByText(technology, { exact: true })).toBeVisible();
  }

  await expect(page.locator(".skill-group")).toHaveCount(9);
  await expect(page.getByRole("heading", { name: "QA & test automation" })).toBeVisible();

  const logo = page.getByRole("img", { name: "National University Philippines logo" });
  await logo.scrollIntoViewIfNeeded();
  await expect(logo).not.toHaveJSProperty("naturalWidth", 0);

  expect(await page.locator("button.contribution-day").count()).toBeGreaterThanOrEqual(300);

  for (const removed of ["#project-builder", "#client-stories"]) {
    await expect(page.locator(removed)).toHaveCount(0);
  }

  const response = await page.request.get("/resume/prince-barachiel-malonzo-resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(errors).toEqual([]);
});

test("command palette opens with the keyboard, filters, and runs actions", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+K");
  const palette = page.getByRole("dialog", { name: "Command menu" });
  await expect(palette).toBeVisible();
  const search = palette.getByRole("combobox", { name: "Search commands" });
  await expect(search).toBeFocused();

  await search.fill("condo");
  const options = palette.getByRole("option");
  await expect(options).toHaveCount(2);
  await expect(options.first()).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("ArrowDown");
  await expect(options.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(search).toHaveAttribute(
    "aria-activedescendant",
    (await options.nth(1).getAttribute("id"))!,
  );

  await search.fill("zzzz");
  await expect(palette.getByText("No results", { exact: false })).toBeVisible();

  await search.fill("experience");
  await page.keyboard.press("Enter");
  await expect(palette).toHaveCount(0);
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeInViewport();

  await page.getByRole("button", { name: "Open command menu" }).first().click();
  await expect(palette).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(palette).toHaveCount(0);

  await page.keyboard.press("Control+K");
  await palette.getByRole("combobox").fill("light mode");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveClass(/light/);
  await expect(palette).toBeVisible();
});

test("dark is the default theme and the toggle persists across reloads", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Toggle light and dark theme" }).first().click();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.getByRole("button", { name: "Toggle light and dark theme" }).first().click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.screenshot({
    path: "test-results/portfolio-desktop-dark.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("mobile menu, form validation, keyboard calendar, and responsive widths", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(page.getByText("Please enter a name between 2 and 80 characters.")).toBeVisible();
  await expect(page.getByLabel("Your name")).toBeFocused();
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const lastDay = page.locator("button.contribution-day").last();
  await lastDay.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(lastDay).not.toBeFocused();
  await expect(page.locator("button.contribution-day:focus")).toHaveCount(1);
  await page.keyboard.press("End");
  await expect(lastDay).toBeFocused();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.screenshot({
    path: "test-results/portfolio-mobile-light.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("light and dark layouts meet automated accessibility checks", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["light", "dark"]) {
    await page.evaluate((value) => {
      localStorage.setItem("theme", value);
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(value);
    }, theme);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        nodes: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  }
  await page.evaluate(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.screenshot({
    path: "test-results/portfolio-desktop-light.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("metadata, sitemap, Open Graph image, old links, and invalid contact requests", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Prince Barachiel Malonzo — Full Stack Developer");
  expect(await page.locator('meta[property="og:image"]').getAttribute("content")).toContain(
    "opengraph-image",
  );
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const image = await request.get("/opengraph-image");
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  await page.goto("/project-builder");
  await expect(page).toHaveURL(/\/#contact$/);
  const contact = await request.post("/api/contact", {
    headers: { Origin: new URL(page.url()).origin },
    data: { name: "Test" },
  });
  expect(contact.status()).toBe(400);
  expect((await contact.json()).message).toContain("check");
});

test("contact submission shows provider acceptance and preserves messages on failure", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("form", { name: "Contact Prince" })).toHaveAttribute(
    "action",
    "/api/contact",
  );
  await expect(page.getByRole("link", { name: "EmailJS", exact: true })).toHaveAttribute(
    "href",
    "https://www.emailjs.com",
  );
  await expect(page.getByRole("link", { name: "Prefer Gmail? Compose an email" })).toHaveAttribute(
    "href",
    /mail\.google\.com/,
  );
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 502,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Your message could not be sent. Please try again or email me directly.",
      }),
    }),
  );
  await page.getByLabel("Your name").fill("Test Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("Your message").fill("I would like to discuss a web application project.");
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(
    page.getByText("Your message could not be sent. Please try again or email me directly."),
  ).toBeVisible();
  await expect(page.getByLabel("Your message")).not.toHaveValue("");
  await page.unroute("**/api/contact");
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Thanks for reaching out. Your message has been submitted.",
      }),
    }),
  );
  await page.getByRole("button", { name: "Send message", exact: true }).click();
  await expect(
    page.getByText("Thanks for reaching out. Your message has been submitted."),
  ).toBeVisible();
  await expect(page.getByLabel("Your message")).toHaveValue("");
});
