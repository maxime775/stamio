// Local responsive browser test. Every remote request is intercepted or aborted; Supabase is never contacted.
// Usage: STAMIO_PLAYWRIGHT_PATH=<existing playwright installation> npm run test:debt-public-layout -- dist
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.STAMIO_PLAYWRIGHT_PATH || "playwright");
const exportDir = resolve(process.argv[2] || "dist");
assert.ok(existsSync(exportDir), `Export introuvable : ${exportDir}`);

const pollId = "5f63845b-fa0d-4d44-a4c0-e16ec9ee67b0";
const seriesId = "4a06579c-4ddc-492c-b841-dd51882c3000";
const choices = ["Oui", "Non", "Ne se prononce pas"].map((label, index) => ({
  id: `22222222-2222-4222-8222-22222222222${index + 7}`,
  poll_id: pollId,
  label,
  position: index + 1,
  choice_key: String.fromCharCode(97 + index)
}));
const resources = [
  ["Dette publique au deuxième trimestre 2026", "https://www.insee.fr/fr/statistiques/9053525"],
  ["Formation brute de capital fixe, capital fixe et consommation de capital fixe", "https://www.insee.fr/fr/statistiques/8988825?sommaire=8988934"],
  ["Patrimoine national par secteur institutionnel et grand type d’actif", "https://www.insee.fr/fr/statistiques/2830290"]
].map(([title, url], index) => ({ id: `55555555-5555-4555-8555-55555555553${index + 1}`, poll_id: pollId, title, url, resource_type: "report", description: "Source Insee", position: index + 1 }));
const poll = {
  id: pollId,
  series_id: seriesId,
  wave_number: 1,
  poll_series: { slug: "dette-publique" },
  question: "Pensez-vous que l’augmentation de la dette publique soit un problème ?",
  description: "La dette publique française atteint 119 % du PIB au deuxième trimestre 2026.",
  status: "open",
  theme: "economie",
  featured: true,
  show_in_results: false,
  archived: false,
  trend_label: "Finances publiques",
  created_at: "2026-10-14T10:00:00Z",
  launched_at: "2026-10-14T10:00:00Z",
  closes_at: "2027-10-20T20:00:00Z",
  choices,
  poll_resources: resources
};
const results = choices.map((choice, index) => ({ choice_id: choice.id, label: choice.label, votes: [7, 4, 1][index] }));
const timestamps = ["2026-10-14T10:00:00Z", "2026-10-15T10:00:00Z", "2026-10-16T10:00:00Z"];
const history = timestamps.flatMap((captured_at, timeIndex) => choices.map((choice, choiceIndex) => ({
  choice_id: choice.id,
  label: choice.label,
  captured_at,
  votes: [[3, 2, 0], [5, 3, 1], [7, 4, 1]][timeIndex][choiceIndex],
  percentage: [[60, 40, 0], [55.56, 33.33, 11.11], [58.33, 33.33, 8.34]][timeIndex][choiceIndex]
})));

const browser = await chromium.launch({ headless: true, executablePath: process.env.STAMIO_CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const evidenceDir = resolve(".expo/debt-public-evidence");
mkdirSync(evidenceDir, { recursive: true });
const errors = [];
const reports = [];

async function inspectViewport(name, viewport) {
  const touchMode = viewport.width === 430;
  const context = await browser.newContext({ viewport, reducedMotion: "reduce", deviceScaleFactor: 1, timezoneId: "Europe/Paris", hasTouch: touchMode, serviceWorkers: "block" });
  const page = await context.newPage();
  page.setDefaultTimeout(20000);
  page.on("pageerror", (error) => errors.push(`${name}: ${error.message}`));
  page.on("requestfailed", (request) => errors.push(`${name}: request failed ${request.url()} (${request.failure()?.errorText ?? "unknown"})`));
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "http://127.0.0.1:4178" && (url.pathname.startsWith("/rest/v1/") || url.pathname.startsWith("/functions/v1/") || url.pathname.startsWith("/auth/v1/"))) {
      const endpoint = url.pathname.split("/").pop();
      if (endpoint === "resolve_public_question") return route.fulfill({ json: [{ poll_id: pollId, series_id: seriesId, series_slug: "dette-publique", wave_number: 1, route_kind: "question" }] });
      if (endpoint === "polls") return route.fulfill({ json: poll });
      if (endpoint === "get-results") return route.fulfill({ json: { results } });
      if (endpoint === "get-results-history") return route.fulfill({ json: { history } });
      if (endpoint === "comments") return route.fulfill({ json: [] });
      if (endpoint === "user") return route.fulfill({ status: 401, json: { message: "fixture anonymous" } });
      return route.fulfill({ json: [] });
    }
    if (url.origin === "http://127.0.0.1:4178") {
      const relative = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      let path = resolve(exportDir, relative);
      assert.ok(path.startsWith(exportDir), "Le chemin de fixture sort de l’export");
      if (!existsSync(path) || !statSync(path).isFile()) path = join(exportDir, "index.html");
      const contentType = ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".ttf": "font/ttf" })[extname(path)] || "application/octet-stream";
      return route.fulfill({ body: readFileSync(path), contentType });
    }
    return route.abort();
  });

  await page.goto("http://127.0.0.1:4178/question/dette-publique", { waitUntil: "domcontentloaded" });
  try {
    await page.getByRole("heading", { level: 1, name: poll.question }).waitFor();
  } catch (error) {
    console.error(JSON.stringify({ name, url: page.url(), title: await page.title(), body: (await page.locator("body").innerText()).slice(0, 2000), errors }, null, 2));
    throw error;
  }
  await page.getByRole("button", { name: "Lire l’édito complet" }).click();
  await page.locator("#debt-investment-chart").waitFor();
  await page.locator("#debt-assets-chart").waitFor();
  await page.locator("#debt-assets-breakdown-chart").waitFor();
  await page.locator("#debt-gdp-chart").waitFor();
  await page.evaluate(() => document.fonts.ready);

  assert.equal(await page.locator("h1").count(), 1);
  assert.equal(await page.getByRole("heading", { level: 2, name: "En bref" }).count(), 1);
  assert.ok(await page.locator("h3").count() >= 4);
  assert.equal(await page.locator('link[rel="canonical"][href="https://stamio.fr/question/dette-publique"]').count(), 1);
  assert.ok((await page.locator('meta[name="description"]').getAttribute("content"))?.includes("dette publique"));
  assert.equal(await page.getByText("Économie", { exact: true }).count(), 1);
  assert.equal(await page.getByText("Les ressources utiles", { exact: true }).count(), 1);
  assert.ok(await page.getByText("Votre réponse", { exact: true }).count() >= 1);
  assert.ok(await page.getByText("Évolution du vote", { exact: true }).count() >= 1);
  assert.ok(await page.getByText("Résultats dans le temps", { exact: true }).count() >= 1);
  assert.ok(await page.getByText("Ouvrez la discussion", { exact: true }).count() >= 1);
  assert.ok(await page.getByText("votes", { exact: true }).count() >= 1);
  for (const resource of resources) assert.equal(await page.getByText(resource.title, { exact: true }).count(), 1, `${name}: ressource absente ${resource.title}`);

  const lineChart = page.locator("#debt-investment-chart");
  const barChart = page.locator("#debt-assets-chart");
  const overviewChart = page.locator("#debt-assets-overview-chart");
  const breakdownChart = page.locator("#debt-assets-breakdown-chart");
  const debtChart = page.locator("#debt-gdp-chart");
  const geometry = await page.evaluate(() => {
    const rect = (element) => { const value = element.getBoundingClientRect(); return { x: value.x, y: value.y, width: value.width, height: value.height, right: value.right }; };
    return {
      viewportWidth: window.innerWidth,
      bodyScrollWidth: document.documentElement.scrollWidth,
      line: rect(document.querySelector("#debt-investment-chart")),
      bars: rect(document.querySelector("#debt-assets-chart")),
      breakdown: rect(document.querySelector("#debt-assets-breakdown-chart")),
      debt: rect(document.querySelector("#debt-gdp-chart")),
      context: rect(document.querySelector("#poll-context"))
    };
  });
  assert.ok(geometry.bodyScrollWidth <= geometry.viewportWidth + 1, `${name}: aucun débordement horizontal`);
  for (const chart of [geometry.line, geometry.bars, geometry.breakdown, geometry.debt]) {
    assert.ok(chart.width >= Math.min(300, viewport.width - 32), `${name}: graphique trop étroit`);
    assert.ok(chart.right <= geometry.viewportWidth + 1, `${name}: graphique hors viewport`);
    assert.ok(chart.height > 300, `${name}: graphique tronqué`);
  }

  const dataPaths = lineChart.locator("svg path");
  assert.equal(await dataPaths.count(), 4);
  const dashPatterns = await dataPaths.evaluateAll((paths) => paths.map((path) => path.getAttribute("stroke-dasharray")));
  assert.equal(dashPatterns.filter(Boolean).length, 2, `${name}: deux séries volume en dash`);
  assert.equal(dashPatterns.filter((value) => !value).length, 2, `${name}: deux séries nominales pleines`);

  const lineSvg = lineChart.locator("svg").first();
  const lineBox = await lineSvg.boundingBox();
  assert.ok(lineBox);
  const linePointer = lineSvg.locator("xpath=following-sibling::div[1]");
  for (const sample of [
    { index: 0, year: "1996", values: ["100,0", "100,0", "100,0", "100,0"] },
    { index: 14, year: "2010", values: ["167,9", "127,5", "186,4", "133,9"] },
    { index: 29, year: "2025", values: ["231,9", "137,8", "172,6", "93,8"] }
  ]) {
    const boundaryInset = sample.index === 0 ? 3 : sample.index === 29 ? -3 : 0;
    const x = 43 + (sample.index / 29) * Math.max(1, lineBox.width - 57) + boundaryInset;
    await activatePointer(linePointer, { x, y: lineBox.height * 0.45 }, touchMode);
    const tooltip = lineChart.locator("#editorial-chart-tooltip");
    await tooltip.waitFor().catch((error) => { throw new Error(`${name}: tooltip courbes absent pour ${sample.year}`, { cause: error }); });
    const text = await tooltip.innerText();
    assert.match(text, new RegExp(sample.year));
    for (const label of ["FBCF nominale", "FBCF volume estimé", "FNCF nominale", "FNCF volume estimé"]) assert.ok(text.includes(label), `${name}: libellé tooltip manquant ${label}`);
    for (const value of sample.values) assert.ok(text.includes(value), `${name}: valeur tooltip manquante ${value}`);
  }

  const barSvg = barChart.locator("svg").first();
  const barBox = await barSvg.boundingBox();
  assert.ok(barBox);
  assert.equal(await overviewChart.locator('rect[fill^="url(#debt-overview-"]').count(), 4, `${name}: quatre barres rayées attendues au niveau 1`);
  const barPointer = barSvg.locator("xpath=following-sibling::div[1]");
  const machinesX = 39 + (1.5 / 4) * Math.max(1, barBox.width - 55);
  await activatePointer(barPointer, { x: machinesX, y: barBox.height * 0.42 }, touchMode);
  const barTooltip = barChart.locator("#editorial-chart-tooltip");
  await barTooltip.waitFor().catch((error) => { throw new Error(`${name}: tooltip stocks absent pour Machines et équipements`, { cause: error }); });
  const barTooltipText = await barTooltip.innerText();
  for (const expected of ["Machines et équipements", "1996/2013", "+31,1 %", "2013/2025", "-5,8 %"]) assert.ok(barTooltipText.includes(expected), `${name}: tooltip stocks manquant ${expected}`);

  const breakdownSvg = breakdownChart.locator("svg").first();
  const breakdownBox = await breakdownSvg.boundingBox();
  assert.ok(breakdownBox);
  assert.equal(await breakdownChart.locator('rect[fill^="url(#debt-breakdown-"]').count(), 10, `${name}: dix barres rayées attendues au niveau 2`);
  assert.ok(breakdownBox.height <= (viewport.width <= 430 ? 552 : 512), `${name}: surplus vertical du niveau 2`);
  const breakdownPointer = breakdownSvg.locator("xpath=following-sibling::div[1]");
  const breakdownY = name === "mobile-390" ? 292 : touchMode ? 270 : 246;
  await activatePointer(breakdownPointer, { x: Math.min(180, breakdownBox.width * 0.42), y: breakdownY }, touchMode);
  const breakdownTooltip = breakdownChart.locator("#editorial-chart-tooltip");
  await breakdownTooltip.waitFor().catch((error) => { throw new Error(`${name}: tooltip décomposition absent`, { cause: error }); });
  const breakdownTooltipText = await breakdownTooltip.innerText();
  for (const expected of ["Autres machines et équipements", "1996/2013", "+0,8 %", "2013/2025", "-1,4 %"]) assert.ok(breakdownTooltipText.includes(expected), `${name}: tooltip décomposition manquant ${expected}; obtenu ${JSON.stringify(breakdownTooltipText)}`);

  const debtSvg = debtChart.locator("svg").first();
  const debtBox = await debtSvg.boundingBox();
  assert.ok(debtBox);
  const debtPointer = debtSvg.locator("xpath=following-sibling::div[1]");
  const debtAnnual2025X = debtBox.width - (viewport.width <= 430 ? 56 : 68);
  await activatePointer(debtPointer, { x: debtAnnual2025X, y: debtBox.height * 0.45 }, touchMode);
  const debtTooltip = debtChart.locator("#editorial-chart-tooltip");
  await debtTooltip.waitFor().catch((error) => { throw new Error(`${name}: tooltip dette/PIB absent`, { cause: error }); });
  const debtTooltipText = await debtTooltip.innerText();
  for (const expected of ["2025", "France", "115,6 %", "Japon", "206,5 %", "États-Unis", "123,9 %"]) assert.ok(debtTooltipText.includes(expected), `${name}: tooltip dette/PIB manquant ${expected}`);

  await activatePointer(debtPointer, { x: debtBox.width - 18, y: debtBox.height * 0.45 }, touchMode);
  const debtQuarterTooltipText = await debtTooltip.innerText();
  for (const expected of ["T2 2026", "France", "119,0 %"]) assert.ok(debtQuarterTooltipText.includes(expected), `${name}: repère France T2 2026 manquant ${expected}`);

  await lineChart.screenshot({ path: join(evidenceDir, `${name}-line-chart.png`) });
  await overviewChart.screenshot({ path: join(evidenceDir, `${name}-bar-chart.png`) });
  await breakdownChart.screenshot({ path: join(evidenceDir, `${name}-breakdown-chart.png`) });
  await debtChart.screenshot({ path: join(evidenceDir, `${name}-debt-gdp-chart.png`) });
  await page.screenshot({ path: join(evidenceDir, `${name}.png`), fullPage: true });
  reports.push({ name, geometry });
  await context.close();
}

try {
  await inspectViewport("desktop-1440", { width: 1440, height: 1000 });
  await inspectViewport("desktop-1024", { width: 1024, height: 900 });
  await inspectViewport("mobile-430", { width: 430, height: 900 });
  await inspectViewport("mobile-390", { width: 390, height: 844 });
  assert.deepEqual(errors, []);
  const bundles = listFiles(exportDir).filter((path) => path.endsWith(".js"));
  const rawBytes = bundles.reduce((sum, path) => sum + statSync(path).size, 0);
  const gzipBytes = bundles.reduce((sum, path) => sum + gzipSync(readFileSync(path)).length, 0);
  console.log(JSON.stringify({ reports, bundle: { files: bundles.length, rawBytes, gzipBytes }, evidenceDir }, null, 2));
} finally {
  await browser.close();
}

async function activatePointer(locator, position, touch) {
  if (touch) await locator.tap({ position });
  else await locator.hover({ position });
}

function listFiles(directory) {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory() ? listFiles(path) : [path];
  });
}
