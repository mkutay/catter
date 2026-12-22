import { expect, test } from "@playwright/test";

const plausibleScript = "https://pl.mkutay.dev/js/plausible.js";

test("the homepage shows the introduction and loads Plausible in the head", async ({
  page,
}) => {
  await page.route(plausibleScript, (route) =>
    route.fulfill({ contentType: "application/javascript", body: "" }),
  );

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  const heading = page.getByRole("heading", { name: "Hey, I’m Kutay!" });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS("font-family", /zodiak/i);
  await expect(heading).toHaveCSS("font-weight", "300");
  await expect(heading.getByText("Kutay", { exact: true })).toHaveCSS(
    "font-style",
    "italic",
  );
  await expect(page.getByRole("main").getByRole("paragraph")).toContainText(
    "mathematics, computer science, and the patterns that connect them",
  );

  await expect(
    page.locator(`head script[src="${plausibleScript}"]`),
  ).toHaveAttribute("data-domain", "mkutay.dev");

  await expect(page.locator('head link[rel="icon"]')).toHaveAttribute(
    "href",
    /^\/favicon\.ico(?:\?|$)/,
  );
});

test("the favicon and robots file are available", async ({ request }) => {
  expect(await request.get("/favicon.ico")).toBeOK();
  const robots = await request.get("/robots.txt");
  expect(robots).toBeOK();
  const rules = await robots.text();
  expect(rules).toContain("Allow: /");
  expect(rules).not.toContain("Sitemap:");
});

test("old pages and endpoints return 404", async ({ request }) => {
  const paths = [
    "/about",
    "/admin",
    "/guestbook",
    "/posts",
    "/projects",
    "/tags",
    "/feed.xml",
    "/sitemap.xml",
    "/api/health",
    "/api/views",
    "/images/favicon.png",
  ];
  for (const path of paths) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
