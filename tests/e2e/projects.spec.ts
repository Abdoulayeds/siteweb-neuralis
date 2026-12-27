import { test, expect, type Page } from "@playwright/test";
import { projects } from "../../src/lib/projects";

// Les montants utilisent des espaces insécables.
const text = (value: string) => new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s"));
const panel = (page: Page) => page.getByRole("tabpanel");
const press = (page: Page, name: string | RegExp) => panel(page).getByRole("button", { name, exact: typeof name === "string" }).first().click();
const tab = (page: Page, name: string) => page.getByRole("tab", { name, exact: true }).click();

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const cut = await panel(page).evaluate((root) => [...root.querySelectorAll<HTMLElement>("*")].filter((item) => item.scrollWidth > item.clientWidth + 2 && getComputedStyle(item).display !== "inline" && !item.matches("input, select, .sr-only")).map((item) => item.textContent));
  expect(cut).toEqual([]);
}

test("the projects page leads to one page per project", async ({ page }) => {
  await page.goto("/projets");
  await expect(page.locator(".project-card")).toHaveCount(projects.length);
  for (const project of projects) await expect(page.locator(`.project-card a[href="${project.path}"]`)).toHaveCount(1);
  await page.getByRole("link", { name: "BlockTask" }).first().click();
  await expect(page.locator("main h1")).toContainText("BlockTask");
  expect((await page.request.get("/portfolio", { maxRedirects: 0 })).status()).toBe(301);
});

test("Neuralis ERP: a sale updates the stock, the customer account and the day", async ({ page }) => {
  await page.goto("/projets/neuralis-erp");
  await press(page, /^Ciment/);
  await press(page, /^Ciment/);
  await press(page, /^Tube/);
  await press(page, "Ajouter : Tube PVC 63 mm");
  await expect(panel(page)).toContainText(text("25 400 FCFA"));
  await fits(page);
  await press(page, "Encaisser la vente");
  await press(page, "Voir le stock");
  await expect(page.getByRole("tab", { name: "Stock" })).toBeFocused();
  await expect(panel(page)).toContainText("2 articles sous le seuil");
  await fits(page);
  await press(page, "Recevoir 20 : Tube PVC 63 mm");
  await expect(panel(page)).toContainText("1 article sous le seuil");
  await tab(page, "Crédit client");
  await press(page, "Enregistrer le versement");
  await expect(panel(page)).toContainText(text("698 500 FCFA"));
  await fits(page);
  await tab(page, "Comptoir");
  await press(page, "Couper le réseau");
  await press(page, /^Fer/);
  await press(page, "À crédit");
  await press(page, "Encaisser la vente");
  await expect(panel(page)).toContainText("1 vente à envoyer");
  await tab(page, "Pilotage");
  await expect(panel(page)).toContainText(text("211 900 FCFA"));
  await tab(page, "Comptoir");
  await press(page, "Rétablir le réseau");
  await tab(page, "Pilotage");
  await expect(panel(page)).toContainText(text("217 700 FCFA"));
  await expect(panel(page)).toContainText(text("704 300 FCFA"));
  await fits(page);
  await page.getByRole("button", { name: "Recommencer la démonstration" }).click();
  await expect(panel(page)).toContainText("Touchez un article");
});

test("Neuralis ERP refuses a credit sale above the limit", async ({ page }) => {
  await page.goto("/projets/neuralis-erp");
  for (let index = 0; index < 2; index++) await press(page, /^Brouette/);
  await expect(panel(page).getByRole("button", { name: /^Brouette/ })).toBeDisabled();
  await panel(page).getByRole("button", { name: /^Tube/ }).click({ clickCount: 16 });
  await panel(page).getByRole("button", { name: /^Fer/ }).click({ clickCount: 162 });
  await panel(page).getByRole("button", { name: /^Ciment/ }).click({ clickCount: 30 });
  await press(page, "À crédit");
  await expect(panel(page).getByRole("alert")).toContainText("plafond");
  await expect(panel(page).getByRole("button", { name: "Encaisser la vente" })).toBeDisabled();
});

test("Wassa Sugu: search, contact and publish", async ({ page }) => {
  await page.goto("/projets/wassa-sugu");
  await press(page, "Mode");
  await expect(panel(page).getByRole("status")).toHaveText("2 produits");
  await press(page, "Tout");
  await panel(page).getByLabel("Quartier").selectOption("Médina Coura");
  await expect(panel(page).getByRole("status")).toHaveText("2 produits");
  await fits(page);
  await press(page, /Canapé/);
  await expect(panel(page)).toContainText(text("« Canapé 3 places » à 76 000 FCFA"));
  await press(page, "Envoyer sur WhatsApp");
  await expect(panel(page)).toContainText("Rien n’a été envoyé");
  await fits(page);
  await press(page, "Voir la boutique");
  await expect(panel(page)).toContainText("Maison Kéita");
  await fits(page);
  await tab(page, "Vendre");
  await panel(page).getByLabel("Prix en FCFA").fill("");
  await press(page, "Publier le produit");
  await expect(panel(page).getByRole("alert")).toBeVisible();
  await panel(page).getByLabel("Nom").fill("Théière émaillée");
  await panel(page).getByLabel("Prix en FCFA").fill("7 500");
  await fits(page);
  await press(page, "Publier le produit");
  await press(page, "Voir dans la recherche");
  await expect(panel(page).getByRole("status")).toHaveText("7 produits");
  await expect(panel(page)).toContainText("Théière émaillée");
});

test("BlockTask: a mission goes from the request to the review", async ({ page }) => {
  await page.goto("/projets/blocktask");
  await tab(page, "Suivre");
  await expect(panel(page)).toContainText("Aucun prestataire choisi");
  await tab(page, "Publier");
  await press(page, "Réparation");
  await panel(page).getByLabel("Budget indicatif en FCFA").fill("12 000");
  await fits(page);
  await press(page, "Publier la mission");
  await press(page, "Voir les candidatures");
  await fits(page);
  await press(page, "Choisir Mariam O.");
  await press(page, "Suivre la mission");
  for (let index = 0; index < 3; index++) await press(page, "Étape suivante");
  await fits(page);
  await press(page, "Valider le travail");
  await expect(panel(page)).toContainText(text("12 000 FCFA"));
  await press(page, "Orange Money");
  await press(page, "Paiement reçu");
  await press(page, "4 sur 5");
  await expect(panel(page)).toContainText("Mission terminée");
  await fits(page);
});

test("Neuralis Mobility: an application waits for a complete file", async ({ page }) => {
  await page.goto("/projets/neuralis-mobility");
  await panel(page).getByLabel("Budget annuel maximum").selectOption("2000000");
  await fits(page);
  await press(page, "Retenir : Licence en génie logiciel");
  await press(page, "Préparer les pièces");
  await panel(page).getByLabel("Diplôme du bac").check();
  await tab(page, "Candidatures");
  await press(page, "Pièces manquantes : Aminata Traoré");
  await panel(page).getByLabel("Lettre de motivation").check();
  await fits(page);
  await press(page, "Suivre la candidature");
  await press(page, "Étape suivante : Aminata Traoré");
  await expect(panel(page)).toContainText("Candidature envoyée");
  await press(page, "Étape suivante : Aminata Traoré");
  await fits(page);
  await tab(page, "Direction");
  await expect(panel(page)).toContainText(/Admissions obtenues\s*2/);
  await expect(panel(page)).toContainText(/Dossiers incomplets\s*1/);
  await fits(page);
});

test("the demonstration buttons follow the keyboard", async ({ page }) => {
  await page.goto("/projets/blocktask");
  await page.getByRole("tab", { name: "Publier" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Choisir" })).toBeFocused();
  await expect(page.getByRole("tab", { name: "Choisir" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Payer et noter" })).toBeFocused();
});
