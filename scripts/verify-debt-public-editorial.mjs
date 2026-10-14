import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  DEBT_ASSET_CATEGORIES,
  DEBT_ASSET_STOCK_SERIES,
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
assert.equal(DEBT_INVESTMENT_SERIES.find((series) => series.key === "fbcf-nominale")?.values.at(-1), 231.8589192696915);
assert.equal(DEBT_INVESTMENT_SERIES.find((series) => series.key === "fncf-volume")?.values.at(-1), 93.79489031120671);

assert.equal(DEBT_ASSET_CATEGORIES.length, 4);
assert.equal(DEBT_ASSET_STOCK_SERIES.length, 2);
assert.equal(DEBT_ASSET_STOCK_SERIES[1].values[1], -0.05787367652615305, "La valeur négative des machines doit rester exacte");

assert.match(charts, /strokeDasharray=\{series\.mode === "volume" \? "7 6" : undefined\}/, "Les séries en volume doivent être en pointillé");
assert.match(charts, /strokeWidth=\{series\.mode === "nominal" \? 2\.4 : 2\.1\}/, "Le style nominal doit rester explicite");
assert.match(charts, /family === "fbcf" \? FBCF_COLOR : FNCF_COLOR/, "Chaque famille doit conserver une couleur commune");
assert.match(charts, /onMouseMove: handleMouseMove/);
assert.match(charts, /onTouchStart=\{\(event\) => selectFromTouch/);
assert.match(charts, /role: "tooltip"/);
assert.doesNotMatch(charts, /Animated|react-native-reanimated/, "Les graphiques éditoriaux ne doivent pas ajouter de mouvement");
assert.doesNotMatch(`${charts}\n${read("lib/debtPublicEditorial.ts")}`, /https?:\/\//, "Les graphiques doivent rester entièrement locaux");

assert.match(editorial, /<h3 style=\{webHeadingStyle\}>/, "Les intertitres Web doivent être de vrais h3");
assert.match(editorial, /<DebtInvestmentLineChart[\s\S]*?<EditorialHeading>Pas tous logés à la même enseigne<\/EditorialHeading>[\s\S]*?<DebtAssetStocksBarChart/, "Les graphiques doivent suivre les passages éditoriaux demandés");
assert.match(brief, /<h2 style=\{webHeadingStyle\}>En bref<\/h2>/, "En bref doit rester un vrai h2");
assert.match(brief, /editorialContent \?\? <MarkdownContent/, "Les autres questions doivent conserver leur rendu Markdown");
assert.match(page, /poll\.series_slug === DEBT_PUBLIC_SERIES_SLUG \? <DebtPublicEditorial compact=\{compact\} \/> : undefined/, "L’édito riche doit être limité au slug dette-publique");

assert.match(seed, /Pensez-vous que l’augmentation de la dette publique soit un problème \?'[\s\S]*?'open', 'economie'/);
assert.ok(!seed.includes("11111111-1111-4111-8111-111111111113"), "L’ancien poll de test ne doit plus être réutilisé");
assert.ok(!seed.includes("33333333-3333-4333-8333-333333333333"), "L’ancienne série locale ne doit plus être réutilisée");
assert.match(seed, /5f63845b-fa0d-4d44-a4c0-e16ec9ee67b0[\s\S]*4a06579c-4ddc-492c-b841-dd51882c3000[\s\S]*dette-publique/);
for (const choice of ["Oui", "Non", "Ne se prononce pas"]) assert.match(seed, new RegExp(`5f63845b-fa0d-4d44-a4c0-e16ec9ee67b0', '${choice.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}'`));
assert.equal((seed.match(/https:\/\/www\.insee\.fr\/fr\/statistiques\//g) ?? []).length, 3, "Les trois ressources locales doivent pointer vers l’Insee");
assert.match(sitemap, /<loc>https:\/\/stamio\.fr\/question\/dette-publique<\/loc>/);

console.log("Debt public editorial checks passed: exact local fixture, semantic brief/editorial, complete cached data, solid nominal lines, dashed volume lines, local interactive charts, Insee resources, and canonical sitemap URL.");
