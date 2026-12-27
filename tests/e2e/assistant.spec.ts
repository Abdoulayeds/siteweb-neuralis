import { test, expect } from "@playwright/test";

test("the assistant answers from its directory, links to the page and suggests other questions", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Poser une question" }).click();
  const panel = page.getByRole("dialog", { name: "Assistant NEURALIS" });
  await expect(panel).toBeVisible();
  await expect(panel.getByLabel("Votre question")).toBeFocused();
  await expect(page.locator(".contact-rail")).toBeHidden();
  await expect(panel.getByRole("list", { name: "Questions proposées" }).getByRole("button")).toHaveCount(3);
  await panel.getByRole("button", { name: "Combien coûte un site web ?" }).click();
  await expect(panel.getByRole("log")).toContainText("200 000 FCFA");
  await panel.getByLabel("Votre question").fill("vous faites des applis android ?");
  await panel.getByLabel("Votre question").press("Enter");
  await expect(panel.getByRole("log")).toContainText("pour Android et iOS");
  await expect(panel.getByLabel("Votre question")).toHaveValue("");
  await panel.getByRole("link", { name: "Applications" }).click();
  await expect(page).toHaveURL(/\/services\/applications$/);
  // The page must stay visible on a phone; on a computer the conversation goes on.
  if (page.viewportSize()!.width < 700) await expect(panel).toBeHidden();
  else await expect(panel.getByRole("log")).toContainText("pour Android et iOS");
});

test("an unknown question leads to WhatsApp or e-mail, with the question already written", async ({ page }) => {
  const requests: string[] = [];
  await page.goto("/contact");
  await page.getByRole("button", { name: "Poser une question" }).click();
  const panel = page.getByRole("dialog", { name: "Assistant NEURALIS" });
  await expect(panel.getByRole("list", { name: "Questions proposées" })).toBeVisible();
  page.on("request", request => { if (!request.url().startsWith("http://127.0.0.1")) requests.push(request.url()); });
  await panel.getByLabel("Votre question").fill("Qui a gagné le match & la coupe ?");
  await panel.getByRole("button", { name: "Envoyer la question" }).click();
  const reply = panel.getByText("Je n’ai pas la réponse à cette question");
  await expect(reply).toBeInViewport({ ratio: 1 });
  await panel.getByLabel("Votre question").fill("Qui a gagné le match & la coupe ?");
  await page.keyboard.press("Enter");
  await expect(reply).toHaveCount(2);
  await expect(reply.last()).toBeInViewport({ ratio: 1 });
  await expect(panel.getByRole("link", { name: "WhatsApp" })).toBeInViewport({ ratio: 1 });
  const whatsapp = new URL((await panel.getByRole("link", { name: "WhatsApp" }).getAttribute("href"))!);
  expect(whatsapp.host).toBe("wa.me");
  expect(whatsapp.searchParams.get("text")).toContain("Qui a gagné le match & la coupe ?");
  const mail = new URL((await panel.getByRole("link", { name: "E-mail" }).getAttribute("href"))!);
  expect(mail.pathname).toBe("contact@neuralis-mali.com");
  expect(mail.searchParams.get("body")).toContain("Qui a gagné le match & la coupe ?");
  expect(requests).toEqual([]);
});

test("the assistant fits the screen, closes with Escape and gives the focus back", async ({ page }) => {
  await page.goto("/services");
  const launcher = page.getByRole("button", { name: "Poser une question" });
  const [button, rail] = [(await launcher.boundingBox())!, (await page.locator(".contact-rail").boundingBox())!];
  expect(button.x + button.width).toBeLessThanOrEqual(rail.x);
  expect(button.height).toBeGreaterThanOrEqual(44);
  await launcher.click();
  const panel = page.getByRole("dialog", { name: "Assistant NEURALIS" });
  const box = (await panel.boundingBox())!;
  const view = page.viewportSize()!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(view.width);
  expect(box.y + box.height).toBeLessThanOrEqual(view.height);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // Nothing, the site header included, may cover the close button.
  await panel.getByRole("button", { name: "Fermer l’assistant" }).click({ trial: true });
  const titleIsClear = () => panel.locator("strong").evaluate(title => { const { left, top } = title.getBoundingClientRect(); return title.contains(document.elementFromPoint(left + 4, top + 4)); });
  expect(await titleIsClear()).toBe(true);
  for (const [width, height] of [[900, 760], [820, 400], [1280, 640]]) {
    await page.setViewportSize({ width, height });
    await expect.poll(titleIsClear, { message: `${width}x${height}` }).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(launcher).toBeFocused();
});

test("each answer comes after a one-second pause, without losing what is typed meanwhile", async ({ page }) => {
  await page.clock.install({ time: new Date("2027-01-15T10:00:00Z") });
  await page.goto("/");
  await page.getByRole("button", { name: "Poser une question" }).click();
  const panel = page.getByRole("dialog", { name: "Assistant NEURALIS" });
  const log = panel.getByRole("log");
  const typing = panel.locator("[data-typing]");
  const input = panel.getByLabel("Votre question");
  // From here the time only moves with runFor.
  await page.clock.pauseAt(new Date("2027-01-15T11:00:00Z"));
  await panel.getByRole("button", { name: "Combien coûte un site web ?" }).click();
  await expect(typing).toBeInViewport({ ratio: 1 });
  await page.clock.runFor(900);
  await expect(typing).toBeVisible();
  await expect(log).not.toContainText("200 000 FCFA");
  await expect(panel.getByRole("link", { name: "WhatsApp" })).toHaveCount(0);
  await expect(log).toBeFocused();
  await input.fill("Qui a gagné le match ?");
  await input.press("Enter");
  await expect(input).toHaveValue("Qui a gagné le match ?");
  await page.clock.runFor(200);
  await expect(typing).toHaveCount(0);
  await expect(log).toContainText("200 000 FCFA");
  await input.press("Enter");
  await expect(typing).toBeInViewport({ ratio: 1 });
  await page.clock.runFor(1100);
  await expect(log).toContainText("Pour plus de précisions, contactez notre équipe");
  await expect(panel.getByRole("link", { name: "WhatsApp" })).toBeInViewport({ ratio: 1 });
  await expect(panel.getByRole("link", { name: "E-mail" })).toBeInViewport({ ratio: 1 });
});

test("a conversation keeps its subject, and never promises a free or underpriced site", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-02-10T10:00:00Z"));
  await page.goto("/");
  await page.getByRole("button", { name: "Poser une question" }).click();
  const panel = page.getByRole("dialog", { name: "Assistant NEURALIS" });
  const input = panel.getByLabel("Votre question");
  const last = panel.locator("[data-question]").last();
  for (const [question, answer] of [
    ["je veux un site web", "site professionnel"],
    ["et avec 20000 ?", "Non : 20 000 FCFA, c’est en dessous de notre prix de départ. Un site professionnel commence à 200 000 FCFA"],
    ["c'est gratuit ?", "Non, ce service est payant. Un site professionnel"],
    ["je veux une application pour gérer les tontines", "demandez confirmation à notre équipe"],
  ]) {
    await input.fill(question);
    await input.press("Enter");
    await expect(last).toContainText(question);
    await expect(last).toContainText(answer);
  }
  // A need to confirm puts the team forward.
  await expect(panel.locator('[data-urgent="true"]')).toBeInViewport({ ratio: 1 });
});
