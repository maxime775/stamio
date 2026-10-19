import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  DEBT_ASSET_BREAKDOWN,
  DEBT_ASSET_CATEGORIES,
  DEBT_ASSET_STOCK_SERIES,
  DEBT_GDP_SERIES,
  DEBT_GDP_SOURCE_NOTES,
  DEBT_GDP_YEARS,
  FRANCE_DEBT_GDP_Q2_2026,
  DEBT_INVESTMENT_SERIES,
  DEBT_INVESTMENT_YEARS,
  DEBT_PUBLIC_QUESTION,
  DEBT_PUBLIC_SERIES_SLUG,
  DEBT_PUBLIC_SUMMARY
} from "../lib/debtPublicEditorial.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replace(/\r\n?/g, "\n");
const charts = read("components/DebtPublicCharts.tsx");
const editorial = read("components/DebtPublicEditorial.tsx");
const brief = read("components/QuestionBrief.tsx");
const page = read("app/poll/[pollId].tsx");
const admin = read("app/admin/index.tsx");
const seed = read("supabase/seed.sql");
const sitemap = read("public/sitemap.xml");

assert.equal(DEBT_PUBLIC_SERIES_SLUG, "dette-publique");
assert.equal(DEBT_PUBLIC_QUESTION, "Pensez-vous que l’augmentation de la dette publique soit un problème ?");
assert.ok(DEBT_PUBLIC_SUMMARY.length <= 520, "Le résumé En bref doit rester compact");
assert.doesNotMatch(DEBT_PUBLIC_SUMMARY, /Zucman|100 M€|1 800/i, "Le sujet dette ne doit pas reprendre le contenu de la taxe Zucman");

assert.equal(DEBT_INVESTMENT_YEARS.length, 30);
assert.equal(DEBT_INVESTMENT_YEARS[0], 1996);
assert.equal(DEBT_INVESTMENT_YEARS.at(-1), 2025);
assert.equal(DEBT_INVESTMENT_SERIES.length, 4);
for (const series of DEBT_INVESTMENT_SERIES) assert.equal(series.values.length, DEBT_INVESTMENT_YEARS.length, `${series.label} doit couvrir toutes les années`);
assert.deepEqual(DEBT_INVESTMENT_SERIES.map((series) => series.label), ["FBCF nominale", "FBCF volume estimé", "FNCF nominale", "FNCF volume estimé"]);
assert.equal(DEBT_INVESTMENT_SERIES.find((series) => series.key === "fbcf-nominale")?.values.at(-1), 231.8589192696915);
assert.equal(DEBT_INVESTMENT_SERIES.find((series) => series.key === "fncf-volume")?.values.at(-1), 93.79489031120671);

assert.equal(DEBT_ASSET_CATEGORIES.length, 4);
assert.equal(DEBT_ASSET_STOCK_SERIES.length, 2);
assert.equal(DEBT_ASSET_STOCK_SERIES[1].values[1], -0.05787367652615305, "La valeur négative des machines doit rester exacte");
assert.equal(DEBT_ASSET_BREAKDOWN.length, 10);
assert.deepEqual(DEBT_ASSET_BREAKDOWN.map((item) => item.label), [
  "Logements",
  "Bâtiments non résidentiels",
  "Ouvrages de génie civil",
  "Matériels de transport",
  "Équipements TIC",
  "Autres machines et équipements",
  "Systèmes d’armes",
  "R&D",
  "Logiciels et bases de données",
  "Œuvres originales"
]);
assert.equal(DEBT_ASSET_BREAKDOWN.find((item) => item.key === "other-machinery")?.values[1], -0.013571355301664201);

assert.equal(DEBT_GDP_YEARS.length, 26);
assert.equal(DEBT_GDP_YEARS[0], 2000);
assert.equal(DEBT_GDP_YEARS.at(-1), 2025);
assert.equal(DEBT_GDP_SERIES.length, 7);
for (const series of DEBT_GDP_SERIES) assert.equal(series.values.length, DEBT_GDP_YEARS.length, `${series.label} doit couvrir 2000-2025`);
assert.equal(DEBT_GDP_SERIES.find((series) => series.key === "france")?.values.at(-1), 115.6);
assert.equal(DEBT_GDP_SERIES.find((series) => series.key === "united-states")?.values[0], null, "FRED ne publie pas d’observation 2000 pour cette série");
assert.equal(DEBT_GDP_SERIES.find((series) => series.key === "united-states")?.values.at(-1), 123.886351);
assert.equal(DEBT_GDP_SERIES.find((series) => series.key === "japan")?.values[0], 118.497727);
assert.equal(DEBT_GDP_SERIES.find((series) => series.key === "japan")?.values.at(-1), 206.525122);
assert.equal(DEBT_GDP_SOURCE_NOTES.length, 4);
assert.deepEqual(DEBT_GDP_SOURCE_NOTES.map((source) => source.dataset), [
  "gov_10dd_edpt1 (A.PC_GDP.S13.GD)",
  "YEQJ",
  "USAGGXWDGGDP",
  "WEO avril 2026, GGXWDG_NGDP"
]);
assert.equal(FRANCE_DEBT_GDP_Q2_2026.label, "T2 2026");
assert.equal(FRANCE_DEBT_GDP_Q2_2026.value, 119.0);
assert.equal(FRANCE_DEBT_GDP_Q2_2026.publisher, "Insee");

assert.match(charts, /strokeDasharray=\{series\.mode === "volume" \? "7 6" : undefined\}/, "Les séries en volume doivent être en pointillé");
assert.match(charts, /strokeWidth=\{series\.mode === "nominal" \? 2\.4 : 2\.1\}/, "Le style nominal doit rester explicite");
assert.match(charts, /family === "fbcf" \? FBCF_COLOR : FNCF_COLOR/, "Chaque famille doit conserver une couleur commune");
assert.match(charts, /title="Évolution de l’investissement public brut et net"/);
assert.match(charts, /subtitle="Indice base 100 en 1996 — prix courants vs volumes"/);
assert.match(charts, /nativeID="debt-assets-overview-chart"[\s\S]*?nativeID="debt-assets-breakdown-chart"/, "Le niveau 2 doit suivre le niveau 1");
assert.match(charts, /getAssetFamilyColor\(item\.family\)/, "La décomposition doit reprendre la couleur de sa famille");
assert.match(charts, /<AssetPatternDefs prefix="debt-overview" \/>/, "Le niveau 1 doit définir les rayures de la première période");
assert.match(charts, /<AssetPatternDefs prefix="debt-breakdown" \/>/, "Le niveau 2 doit définir les rayures de la première période");
assert.match(charts, /seriesIndex === 0 \? assetPatternUrl\("debt-overview"/, "La période 1996\/2013 du niveau 1 doit être rayée");
assert.match(charts, /seriesIndex === 0 \? assetPatternUrl\("debt-breakdown"/, "La période 1996\/2013 du niveau 2 doit être rayée");
assert.match(charts, /nativeID="debt-gdp-chart"/);
assert.match(charts, /2000–2025/);
assert.match(charts, /gov_10dd_edpt1/);
assert.match(charts, /USAGGXWDGGDP/);
assert.match(charts, /GGXWDG_NGDP/);
assert.match(charts, /T2 2026/);
assert.match(charts, /onMouseMove: selectFromClient/);
assert.match(charts, /onPointerDown: selectFromClient/);
assert.match(charts, /onTouchStart=\{\(event\) => selectFromTouch/);
assert.match(charts, /role: "tooltip"/);
assert.doesNotMatch(charts, /Animated|react-native-reanimated/, "Les graphiques éditoriaux ne doivent pas ajouter de mouvement");
assert.doesNotMatch(`${charts}\n${read("lib/debtPublicEditorial.ts")}`, /https?:\/\//, "Les graphiques doivent rester entièrement locaux");

assert.match(editorial, /<h3 style=\{webHeadingStyle\}>/, "Les intertitres Web doivent être de vrais h3");
assert.match(editorial, /Il y a des sujets dont la complexité apparente[\s\S]*?<EditorialHeading>Les actifs de la dette<\/EditorialHeading>[\s\S]*?<EditorialHeading>Suivre les flux<\/EditorialHeading>/, "Le début du Word doit être reproduit dans son ordre");
assert.match(editorial, /Il faut bien comprendre que le flux d’investissement brut \(FBCF\)[\s\S]*?<DebtInvestmentLineChart compact=\{compact\} \/>[\s\S]*?Ainsi, selon notre reconstruction, la FNCF/, "Le premier graphique doit séparer les deux paragraphes demandés");
assert.match(editorial, /<DebtInvestmentLineChart[\s\S]*?<EditorialHeading>Pas tous logés à la même enseigne<\/EditorialHeading>[\s\S]*?<DebtAssetStocksCharts[\s\S]*?<EditorialHeading>L’endettement sans fin<\/EditorialHeading>[\s\S]*?<DebtGdpLineChart/, "Les graphiques doivent suivre les emplacements demandés");
assert.doesNotMatch(editorial, /La dette de la France|Regarder sous le capot|Ce que les données permettent de conclure/, "Les anciens intertitres réécrits doivent disparaître");
assert.match(brief, /<h2 style=\{webHeadingStyle\}>En bref<\/h2>/, "En bref doit rester un vrai h2");
assert.match(brief, /editorialContent \?\? <MarkdownContent/, "Les autres questions doivent conserver leur rendu Markdown");
assert.match(page, /poll\.series_slug === DEBT_PUBLIC_SERIES_SLUG \? <DebtPublicEditorial compact=\{compact\} \/> : undefined/, "L’édito riche doit être limité au slug dette-publique");
assert.match(page, /<ResourceBand pollId=\{poll\.id\} resources=\{poll\.resources \?\? \[\]\}/, "Les ressources publiques doivent venir du poll chargé");
assert.match(admin, /detail\.resources \?\? detail\.poll\.resources \?\? \[\]/, "L’admin doit recharger les ressources existantes");
assert.match(admin, /resources: includeResources \? normalizeResources\(resources\) : \[\]/, "L’admin doit continuer à enregistrer les ressources par le mécanisme générique");

assert.match(seed, /Pensez-vous que l’augmentation de la dette publique soit un problème \?'[\s\S]*?'open', 'economie'/);
assert.ok(!seed.includes("11111111-1111-4111-8111-111111111113"), "L’ancien poll de test ne doit plus être réutilisé");
assert.ok(!seed.includes("33333333-3333-4333-8333-333333333333"), "L’ancienne série locale ne doit plus être réutilisée");
assert.match(seed, /5f63845b-fa0d-4d44-a4c0-e16ec9ee67b0[\s\S]*4a06579c-4ddc-492c-b841-dd51882c3000[\s\S]*dette-publique/);
for (const choice of ["Oui", "Non", "Ne se prononce pas"]) assert.match(seed, new RegExp(`5f63845b-fa0d-4d44-a4c0-e16ec9ee67b0', '${choice.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}'`));
assert.equal((seed.match(/https:\/\/www\.insee\.fr\/fr\/statistiques\//g) ?? []).length, 3, "Les trois ressources locales doivent pointer vers l’Insee");
assert.match(sitemap, /<loc>https:\/\/stamio\.fr\/question\/dette-publique<\/loc>/);

console.log("Debt public editorial checks passed: Word-faithful copy, corrected investment labels, linked asset hierarchy, institutional debt series, France Q2 2026 marker, local interactive charts, admin-managed resources, and canonical sitemap URL.");
