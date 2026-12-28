import { expect, test } from "@playwright/test";

test("the neural canvas remains visible behind a dark, translucent homepage hero", async ({ page }) => {
  await page.goto("/");

  const appearance = await page.locator(".studio-hero").evaluate(hero => {
    const canvas = document.querySelector<HTMLCanvasElement>(".neural-background")!;
    const heading = hero.querySelector("h1")!;
    const heroStyle = getComputedStyle(hero);

    const pixels = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data;
    let canvasDrawn = false;
    for (let index = 3; index < pixels.length; index += 4) {
      if (pixels[index] > 0) { canvasDrawn = true; break; }
    }

    return {
      pageBackground: getComputedStyle(document.documentElement).backgroundColor,
      heroBackground: heroStyle.backgroundImage,
      navyVeilOpacity: Number(heroStyle.backgroundImage.match(/rgba\(15, 23, 42, (0\.[0-9]+)\)/)?.[1]),
      headingColor: getComputedStyle(heading).color,
      canvasOpacity: Number(getComputedStyle(canvas).opacity),
      canvasBehindContent: Number(getComputedStyle(canvas).zIndex) < Number(getComputedStyle(document.querySelector("main")!).zIndex),
      canvasDrawn,
    };
  });

  expect(appearance.pageBackground).toBe("rgb(15, 23, 42)");
  expect(appearance.heroBackground).toMatch(/rgba\(15, 23, 42, 0\.[0-9]+\)/);
  expect(appearance.navyVeilOpacity).toBeLessThanOrEqual(0.78);
  expect(appearance.headingColor).toBe("rgb(255, 255, 255)");
  expect(appearance.canvasOpacity).toBeGreaterThanOrEqual(0.75);
  expect(appearance.canvasBehindContent).toBe(true);
  expect(appearance.canvasDrawn).toBe(true);

  const network = page.locator(".studio-hero figure[aria-labelledby]");
  await expect(network).toBeVisible();
  await expect(network.getByRole("link")).toHaveCount(6);
});

test("dark sections keep their titles, texts and links readable", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#secteurs");

  const appearance = await section.evaluate(element => ({
    background: getComputedStyle(element).backgroundImage,
    navyVeilOpacity: Number(getComputedStyle(element).backgroundImage.match(/rgba\(15, 23, 42, (0\.[0-9]+)\)/)?.[1]),
    title: getComputedStyle(element.querySelector("h2")!).color,
    copy: getComputedStyle(element.querySelector(".studio-copy")!).color,
    link: getComputedStyle(element.querySelector("li a")!).color,
  }));

  expect(appearance.background).toMatch(/rgba\(15, 23, 42, 0\.[0-9]+\)/);
  expect(appearance.navyVeilOpacity).toBeLessThanOrEqual(0.78);
  expect(appearance.title).toBe("rgb(255, 255, 255)");
  expect(appearance.copy).toBe("rgb(214, 232, 239)");
  expect(appearance.link).toBe("rgb(255, 255, 255)");
});

test("secondary page heroes preserve the same readable network treatment", async ({ page }) => {
  await page.goto("/services");
  const hero = page.locator(".page-hero");

  const appearance = await hero.evaluate(element => ({
    background: getComputedStyle(element).backgroundImage,
    navyVeilOpacity: Number(getComputedStyle(element).backgroundImage.match(/rgba\(15, 23, 42, (0\.[0-9]+)\)/)?.[1]),
    title: getComputedStyle(element.querySelector("h1")!).color,
    copy: getComputedStyle(element.querySelector(".studio-copy")!).color,
  }));

  expect(appearance.background).toMatch(/rgba\(15, 23, 42, 0\.[0-9]+\)/);
  expect(appearance.navyVeilOpacity).toBeLessThanOrEqual(0.78);
  expect(appearance.title).toBe("rgb(255, 255, 255)");
  expect(appearance.copy).toBe("rgb(214, 232, 239)");
});
