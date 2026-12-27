import { test, expect } from "@playwright/test";
import { menuForPath, menuLinks, navMenus } from "../../src/lib/navigation";

test("every menu link is unique and leads to an existing page and section", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name === "mobile", "same links on both layouts");
  const links = navMenus.flatMap(menuLinks);
  expect(new Set(links).size).toBe(links.length);
  for (const href of links) {
    const [path, anchor] = href.split("#");
    const response = await request.get(path);
    expect(response.status(), href).toBe(200);
    if (anchor) expect(await response.text(), href).toContain(`id="${anchor}"`);
  }
});

test("each page highlights the menu it belongs to", () => {
  expect(menuForPath("/services/plateformes")?.id).toBe("expertises");
  expect(menuForPath("/solutions")?.id).toBe("secteurs");
  expect(menuForPath("/neuralis-campus")?.id).toBe("realisations");
  expect(menuForPath("/projets/blocktask")?.id).toBe("realisations");
  expect(menuForPath("/")).toBeUndefined();
});

test.describe("desktop panels", () => {
  test.beforeEach(({}, testInfo) => { test.skip(testInfo.project.name === "mobile", "desktop layout only"); });

  test("open one at a time and close with the button, Escape or an outside click", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    const panel = (name: string) => page.getByRole("group", { name, exact: true });
    for (const menu of navMenus) {
      await nav.getByRole("button", { name: menu.label }).click();
      await expect(page.locator('header [role="group"]:visible')).toHaveCount(1);
      await expect(panel(menu.label)).toBeVisible();
      await expect(nav.getByRole("button", { name: menu.label })).toHaveAttribute("aria-expanded", "true");
      const box = (await panel(menu.label).boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(1000);
    }
    const about = nav.getByRole("button", { name: "À propos" });
    await panel("À propos").getByRole("button", { name: "Fermer" }).click();
    await expect(panel("À propos")).toBeHidden();
    await expect(about).toBeFocused();
    await about.press("Enter");
    await expect(panel("À propos")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(panel("À propos")).toBeHidden();
    await expect(about).toBeFocused();
    await about.click();
    await panel("À propos").getByText("Nos engagements au quotidien").click();
    await expect(panel("À propos")).toBeVisible();
    await page.mouse.click(720, 960);
    await expect(panel("À propos")).toBeHidden();
  });

  test("links navigate, close the panel and mark the current menu", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    await nav.getByRole("button", { name: "Expertises" }).click();
    await page.getByRole("group", { name: "Expertises", exact: true }).getByRole("link", { name: "ERP pour PME" }).click();
    await expect(page).toHaveURL(/\/services\/plateformes#erp-pme$/);
    await expect(page.locator('header [role="group"]:visible')).toHaveCount(0);
    await expect(nav.getByRole("button", { name: "Expertises" })).toHaveAttribute("data-active", "true");

    // Same-page anchors: the panel must close and the section must not sit under the header.
    for (const [label, anchor] of [["Commerces et marques", "#commerces"], ["ONG et associations", "#ong"]]) {
      await nav.getByRole("button", { name: "Secteurs" }).click();
      await page.getByRole("group", { name: "Secteurs", exact: true }).getByRole("link", { name: label }).click();
      await expect(page.locator('header [role="group"]:visible')).toHaveCount(0);
      await expect(page).toHaveURL(new RegExp(`/solutions${anchor}$`));
      const target = page.locator(anchor);
      await expect(target).toBeInViewport();
      await expect.poll(async () => (await target.boundingBox())!.y).toBeGreaterThanOrEqual(80);
    }
  });

  test("the keyboard walks through an open panel and leaving it closes it", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Navigation principale" });
    await nav.getByRole("button", { name: "À propos" }).focus();
    await page.keyboard.press("Enter");
    const panel = page.getByRole("group", { name: "À propos", exact: true });
    for (let index = 0; index < 2; index++) await page.keyboard.press("Tab");
    await expect(panel.getByRole("link", { name: "À propos de NEURALIS" })).toBeFocused();
    for (let index = 0; index < 5; index++) await page.keyboard.press("Tab");
    await expect(panel).toBeHidden();
  });

  test("panels fit small laptops without sideways scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 640 });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("button", { name: "Expertises" }).click();
    const box = (await page.getByRole("group", { name: "Expertises", exact: true }).boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(641);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
});

test("mobile menu unfolds one section at a time with comfortable targets", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "mobile layout only");
  await page.goto("/");
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  const nav = page.getByRole("navigation", { name: "Navigation mobile" });
  for (const menu of navMenus) {
    await nav.getByRole("button", { name: menu.label }).click();
    await expect(nav.locator('button[aria-expanded="true"]')).toHaveCount(1);
    await expect(nav.getByRole("link", { name: menu.overviewLabel })).toBeVisible();
    const heights = await nav.locator("a:visible, button:visible").evaluateAll((items) => items.map((item) => item.getBoundingClientRect().height));
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await nav.getByRole("link", { name: "Notre méthode" }).click();
  await expect(page).toHaveURL(/\/a-propos#methode$/);
  await expect(nav).toBeHidden();
});
