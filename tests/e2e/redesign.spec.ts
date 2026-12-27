import { test, expect } from "@playwright/test";
import { expertises, getExpertise } from "../../src/lib/expertises";
import { businessInfo } from "../../src/lib/business-info";
import { projectPages, projects } from "../../src/lib/projects";
import { sectors } from "../../src/lib/sectors";
import { topicPath, topics } from "../../src/lib/topics";

const pages = ["/", "/neuralis-campus", "/services", "/solutions", "/projets", "/tarifs", "/a-propos", "/contact", "/mentions-legales", "/confidentialite", ...projectPages.map(project => project.path), ...expertises.map(expertise => `/services/${expertise.id}`), ...topics.map(topicPath)];

test("homepage leads once to each expertise, project and sector, without opening a window", async ({ page }) => {
  await page.goto("/");
  const main = page.locator("main");
  for (const expertise of expertises) await expect(main.locator(`#expertises a[href="/services/${expertise.id}"]`)).toHaveCount(1);
  for (const sector of sectors) await expect(main.locator(`a[href="/solutions#${sector.id}"]`)).toHaveCount(1);
  await expect(main.locator('button[aria-haspopup="dialog"]')).toHaveCount(0);
  await expect(page.getByTestId("neural-head")).toHaveCount(0);
  const tabs = page.getByRole("tablist", { name: "Nos réalisations" }).getByRole("tab");
  await expect(tabs).toHaveCount(projects.length);
  for (const [index, project] of projects.entries()) {
    await tabs.nth(index).click();
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.getByRole("tabpanel").getByRole("link")).toHaveAttribute("href", project.path);
    await expect(page.getByRole("tabpanel").getByRole("img")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.keyboard.press("ArrowRight");
  await expect(tabs.first()).toBeFocused();
});

const glassCards = [
  ["/", "#expertises .goal-card", 3], ["/", "#questions .studio-faq", 4], ["/projets", ".project-card", projects.length], ["/tarifs", ".price-card", 3], ["/contact", ".contact-card", 2],
  ["/neuralis-campus", ".studio-cta", 1], ["/neuralis-campus", ".studio-faq", 5], ["/services/sites-web", ".studio-faq", 5], ["/services/sites-web", ".lead-advice", 1],
  ["/services/plateformes", ".lead-advice", 1], ["/erp-pme-mali", ".lead-advice", 1], ["/erp-pme-mali", ".studio-faq", 4],
] as const;
for (const [path, selector, count] of glassCards) {
  test(`${path} ${selector}: the glass lets the background through and stays readable`, async ({ page }) => {
    await page.goto(path);
    const cards = page.locator(`main ${selector}`);
    await expect(cards).toHaveCount(count);
    expect(await cards.first().evaluate(card => getComputedStyle(card.closest("section")!).backgroundImage)).toContain("fond-ruban.svg");
    const { filter, alpha, contrast } = await cards.first().evaluate(card => {
      const canvas = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true })!;
      const rgb = (color: string) => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = color; canvas.fillRect(0, 0, 1, 1); return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3); };
      const light = (color: number[]) => color.map(value => value / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
      const style = getComputedStyle(card);
      const alpha = Number(style.backgroundColor.match(/[\d.]+(?=\)$)/)![0]);
      // Worst case: the darkest blue of the ribbon right behind the glass.
      const behind = light([10, 63, 168].map(value => 255 * alpha + value * (1 - alpha)));
      const texts = [...card.querySelectorAll<HTMLElement>("h2, h3, p, small, summary, label, a, .project-card-more")].filter(item => !item.className.includes("site-button"));
      return { filter: style.backdropFilter, alpha, contrast: Math.min(...texts.map(item => (behind + .05) / (light(rgb(getComputedStyle(item).color)) + .05))) };
    });
    expect(filter).toContain("blur");
    expect(alpha).toBeLessThan(.8);
    expect(contrast).toBeGreaterThanOrEqual(4.5);
  });
}

test("each expertise and topic opens on its own scene, with nothing cut or too small to read", async ({ page }) => {
  for (const [path, expertise] of [...expertises.map(item => [`/services/${item.id}`, item] as const), ...topics.map(item => [topicPath(item), item] as const)]) {
    await page.goto(path);
    const scene = page.locator(".ribbon-lead").getByRole("img", { name: expertise.visualAlt });
    await expect(scene).toBeVisible();
    const problems = await scene.evaluate(root => [...root.querySelectorAll<HTMLElement>("*")].filter(item => {
      const text = [...item.childNodes].some(node => node.nodeType === Node.TEXT_NODE && node.textContent!.trim());
      return text && (parseFloat(getComputedStyle(item).fontSize) < 13 || (getComputedStyle(item).display !== "inline" && item.scrollWidth > item.clientWidth + 1));
    }).map(item => item.textContent));
    expect(problems, expertise.id).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("navigation call to action uses the brand navy with readable white text", async ({ page }) => {
  await page.goto("/");
  const isMobile = await page.getByRole("button", { name: "Ouvrir le menu" }).isVisible();
  if (isMobile) await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  const cta = isMobile
    ? page.getByRole("navigation", { name: "Navigation mobile" }).getByRole("link", { name: "Parler à un expert" })
    : page.locator("header").getByRole("link", { name: "Parler à un expert" }).first();
  await expect(cta).toBeVisible();
  const colors = await cta.evaluate(element => {
    const style = getComputedStyle(element);
    return { background: style.backgroundColor, text: style.color };
  });
  expect(colors).toEqual({ background: "rgb(15, 23, 42)", text: "rgb(255, 255, 255)" });
});

test("header and footer use calm brand-tinted surfaces instead of near-white blocks", async ({ page }) => {
  await page.goto("/");
  const redChannel = async (selector: string) => page.locator(selector).first().evaluate(element => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d")!;
    context.fillStyle = getComputedStyle(element).backgroundColor;
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data[0];
  });
  expect(await redChannel("header")).toBeLessThan(235);
  expect(await redChannel("footer")).toBeLessThan(230);
});

for (const route of pages) {
  test(`page ${route} is readable and navigable`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("main h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    const canonical = new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!);
    expect(canonical.origin).toBe("https://neuralis-mali.com");
    expect(canonical.pathname).toBe(route);
    const brokenImages = await page.locator("main img:visible").evaluateAll(async images => {
      const broken: string[] = [];
      await Promise.all(images.map(async image => {
        const img = image as HTMLImageElement;
        img.loading = "eager";
        try { await img.decode(); } catch { broken.push(img.src); }
      }));
      return broken;
    });
    expect(brokenImages).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("the mobile menu closes and marks the current page", async ({ page }) => {
  await page.goto("/a-propos");
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  const mobile = page.getByRole("navigation", { name: "Navigation mobile" });
  await expect(mobile).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(mobile).not.toBeVisible();
  await page.getByRole("button", { name: "Ouvrir le menu" }).click();
  await mobile.getByRole("button", { name: "Secteurs" }).click();
  await mobile.getByRole("link", { name: "Tous les secteurs" }).click();
  await expect(page).toHaveURL(/\/solutions$/);
  await expect(mobile).not.toBeVisible();
  const activeTab = page.getByRole("navigation", { name: "Accès rapides mobile" }).getByRole("link", { name: "Secteurs", exact: true });
  await expect(activeTab).toHaveAttribute("aria-current", "page");
  await expect(activeTab).toBeInViewport();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("home and expertise visual snapshots", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.locator("main img:visible").evaluateAll(images => Promise.all(images.map(image => { const img = image as HTMLImageElement; img.loading = "eager"; return img.decode(); })));
  await page.screenshot({ path: testInfo.outputPath("hero.png") });
  await page.screenshot({ path: testInfo.outputPath("home.png"), fullPage: true });
  await page.goto("/services");
  await page.locator("main img:visible").evaluateAll(images => Promise.all(images.map(image => { const img = image as HTMLImageElement; img.loading = "eager"; return img.decode(); })));
  await page.screenshot({ path: testInfo.outputPath("services.png"), fullPage: true });
  await page.goto("/services/sites-web");
  await page.screenshot({ path: testInfo.outputPath("expertise.png"), fullPage: true });
});

test("homepage questions stay collapsed until opened", async ({ page }) => {
  await page.goto("/");
  const faq = page.locator("#questions .studio-faq").first();
  await expect(faq).not.toHaveAttribute("open");
  await faq.locator("summary").click();
  await expect(faq).toHaveAttribute("open", "");
});

test("service information remains reachable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4180/services");
  await page.locator("main").getByRole("link", { name: /^Sites web/ }).click();
  await expect(page.locator("main h1")).toHaveText(getExpertise("sites-web")!.h1);
  await expect(page.getByRole("heading", { name: "Site e-commerce" })).toBeVisible();
  await context.close();
});

test("the overview lists each expertise once and leads to its page", async ({ page }) => {
  await page.goto("/services");
  const rows = page.locator("main .expertise-rows a");
  await expect(rows).toHaveCount(expertises.length);
  for (const expertise of expertises) await expect(page.locator(`main a[href="/services/${expertise.id}"]`)).toHaveCount(1);
  await expect(page.locator("main button")).toHaveCount(0);
});

const summaries = [
  ...expertises.map((expertise) => ({ path: `/services/${expertise.id}`, count: expertise.sections.length + 2 })),
  ...topics.map((topic) => ({ path: topicPath(topic), count: topic.sections.length + 2 })),
  { path: "/solutions", count: sectors.length },
];
for (const { path, count } of summaries) {
  test(`the summary of ${path} leads to visible section titles`, async ({ page }) => {
    await page.goto(path);
    const links = page.getByRole("navigation", { name: "Sommaire de la page" }).getByRole("link");
    await expect(links).toHaveCount(count);
    for (const link of await links.all()) {
      const anchor = (await link.getAttribute("href"))!;
      await link.click();
      const title = page.locator(`${anchor} h2`);
      await expect(title).toBeInViewport({ ratio: 1 });
      const covered = await title.evaluate(async element => {
        await new Promise(done => setTimeout(done, 700));
        const { left, top } = element.getBoundingClientRect();
        return !element.contains(document.elementFromPoint(left + 4, top + 4));
      });
      expect(covered, `${path}${anchor}`).toBe(false);
    }
  });
}

test("each topic page answers at its own address, and its expertise leads to it", async ({ page }) => {
  for (const topic of topics) {
    const response = await page.goto(`/services/${topic.expertiseId}`);
    expect(response!.status()).toBe(200);
    await page.locator(`main a[href="${topicPath(topic)}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${topicPath(topic)}$`));
    await expect(page.locator("main h1")).toHaveText(topic.h1);
    const direct = await page.goto(topicPath(topic));
    expect(direct!.request().redirectedFrom()).toBeNull();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${businessInfo.siteUrl}${topicPath(topic)}`);
    await expect(page.getByRole("navigation", { name: "Fil d’Ariane" }).getByRole("link")).toHaveCount(3);
  }
});

test("former addresses lead to the merged pages", async ({ page }) => {
  for (const [from, to] of [["/offres", "/services"], ["/creation-site-web-bamako", "/services/sites-web"], ["/entreprise-informatique-mali", "/services/consulting"]]) {
    const response = await page.goto(from);
    expect(response!.status()).toBe(200);
    expect((await response!.request().redirectedFrom()!.response())!.status()).toBe(301);
    expect(new URL(page.url()).pathname).toBe(to);
  }
});

test("contact offers a short form, or direct alternatives when it is not configured", async ({ page }) => {
  await page.goto("/contact");
  const form = page.locator("main form");
  if (await form.count()) {
    await expect(form).toHaveAttribute("action", "https://api.web3forms.com/submit");
    await expect(form.locator('input[name="access_key"]')).toHaveValue(/\S+/);
    await expect(form.locator("label")).toHaveCount(4);
    // A visitor who ticks the anti-spam box would be treated as a robot.
    await expect(form.locator('input[name="botcheck"]')).toBeHidden();
    for (const label of ["Nom", "Téléphone ou WhatsApp", "Votre besoin"]) await expect(form.getByLabel(label)).toHaveAttribute("required", "");
    await expect(form.getByLabel(/^E-mail/)).not.toHaveAttribute("required");
    await expect(form.getByRole("link", { name: "Confidentialité" })).toHaveAttribute("href", "/confidentialite");
  } else {
    await expect(page.getByRole("link", { name: "Écrire par e-mail", exact: true })).toHaveAttribute("href", `mailto:${businessInfo.email}?subject=Mon%20projet%20digital%20NEURALIS`);
    await expect(page.getByRole("link", { name: "Échanger sur WhatsApp", exact: true })).toHaveAttribute("href", businessInfo.whatsappUrl);
  }
  await expect(page.locator(".contact-channels a")).toHaveCount(4);
  // The footer call to action would only lead back here.
  await expect(page.getByRole("heading", { name: "Parlons de votre projet" })).toHaveCount(1);
});

test("about shows the whole method, and the footer leads to the legal pages", async ({ page }) => {
  await page.goto("/a-propos");
  await expect(page.locator(".method-steps li")).toHaveCount(4);
  await expect(page.locator("main button")).toHaveCount(0);
  await expect(page.locator("footer").getByRole("heading", { name: "Parlons de votre projet" })).toBeVisible();
  const legal = page.getByRole("navigation", { name: "Informations légales" });
  await legal.getByRole("link", { name: "Mentions légales" }).click();
  await expect(page.locator("main h1")).toHaveText("Mentions légales");
  await expect(page.locator("main dt", { hasText: "Raison sociale" })).toBeVisible();
  await legal.getByRole("link", { name: "Confidentialité" }).click();
  await expect(page.locator("main h1")).toHaveText("Politique de confidentialité");
});

test("page content remains readable with animations enabled", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("main h1")).toBeVisible();
  const sections = page.locator("main > .studio-section > .studio-container");
  for (const section of await sections.all()) {
    await section.locator("h2").first().scrollIntoViewIfNeeded();
    await expect.poll(() => section.evaluate(element => Number(getComputedStyle(element).opacity))).toBeGreaterThan(0.9);
  }
});
