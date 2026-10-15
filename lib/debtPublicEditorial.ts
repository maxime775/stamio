export const DEBT_PUBLIC_SERIES_SLUG = "dette-publique";

export const DEBT_PUBLIC_QUESTION = "Pensez-vous que l’augmentation de la dette publique soit un problème ?";

export const DEBT_PUBLIC_SUMMARY =
  "La dette publique française est passée de 60,6 % du PIB en 1996 à 119 % au deuxième trimestre 2026. Mais juger cette hausse suppose aussi de regarder ce qu’elle a financé : investissement public brut et net, dépréciation du capital et évolution des actifs publics. Cette analyse retrace près de trente ans d’investissement public pour déterminer dans quelle mesure l’endettement s’est accompagné d’une accumulation de richesse collective.";

export const DEBT_PUBLIC_DESCRIPTION =
  "La dette publique française atteint 119 % du PIB au deuxième trimestre 2026. Pour apprécier cette hausse, l’édito met en regard l’endettement, l’investissement public brut et net, l’usure du capital ainsi que l’évolution des différentes catégories d’actifs publics.";

export const DEBT_INVESTMENT_YEARS = [
  1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005,
  2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015,
  2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025
] as const;

export type DebtInvestmentFamily = "fbcf" | "fncf";
export type DebtInvestmentMode = "nominal" | "volume";

export type DebtInvestmentSeries = {
  key: string;
  label: string;
  family: DebtInvestmentFamily;
  mode: DebtInvestmentMode;
  values: readonly number[];
};

export const DEBT_INVESTMENT_SERIES: readonly DebtInvestmentSeries[] = [
  {
    key: "fbcf-nominale",
    label: "FBCF nominale",
    family: "fbcf",
    mode: "nominal",
    values: [
      100.0, 94.90678218776856, 95.85211428170545, 100.9646245856499, 110.63016293386183,
      112.6260588947156, 113.45388217549153, 121.30066471403266, 129.1123699949138,
      137.47654208393988, 141.8471683883754, 148.7626497360436, 155.05726362312996,
      163.86340915867197, 167.94464808741253, 162.48487293263412, 166.79762176193063,
      170.1159303365663, 160.95725836154128, 152.17917463212726, 153.5050949716751,
      154.617044039497, 161.67458828068823, 177.2611677219075, 168.83561043197642,
      179.1728782643773, 193.30375151270673, 210.11101952049387, 223.6701334689654,
      231.8589192696915
    ]
  },
  {
    key: "fbcf-volume",
    label: "FBCF volume estimé",
    family: "fbcf",
    mode: "volume",
    values: [
      100.0, 93.4593291607615, 94.1123501265661, 98.10930591418307, 103.95695761480862,
      104.24946934153816, 103.31322443827233, 108.27672929419381, 112.71324273677219,
      116.75277562981212, 116.43102667657978, 118.5753463744062, 119.34416859288451,
      126.35401016446164, 127.49072722636284, 119.52480143486953, 120.87485353147315,
      122.92657624200454, 116.26382138535516, 111.330715577324, 111.69487271032006,
      110.72962372018688, 114.01235482125448, 123.03875909913387, 116.30003961166157,
      120.12911420381262, 121.24236076389705, 127.91045553759677, 134.23208245377083,
      137.80697895938522
    ]
  },
  {
    key: "fncf-nominale",
    label: "FNCF nominale",
    family: "fncf",
    mode: "nominal",
    values: [
      100.0, 62.79363932056378, 60.110227683411594, 75.18973617636428, 114.7542464763281,
      109.45970365016252, 101.41850379472348, 123.03939284423565, 142.11239609685572,
      159.2518973617636, 154.77954463317658, 162.62197325623404, 164.14889772316582,
      192.66353451391396, 186.40224069389217, 127.59306107697859, 127.19551861221521,
      130.70112034694614, 77.15034333212863, 35.164438019515664, 34.45970365016267,
      21.45825804119984, 37.80267437658109, 96.15106613660994, 40.20599927719552,
      59.99277195518608, 58.33032164799407, 107.1557643657391, 154.46331767256947,
      172.5876400433683
    ]
  },
  {
    key: "fncf-volume",
    label: "FNCF volume estimé",
    family: "fncf",
    mode: "volume",
    values: [
      100.0, 63.54896367999959, 61.86689181308792, 74.60986442978049, 105.5859970454214,
      99.50253069275792, 89.64797482288483, 105.51920979181139, 119.0369047624356,
      129.25709762073856, 120.80616675915326, 123.05971347628386, 117.81268190755246,
      139.26155047500257, 133.86212671182003, 86.85410232031106, 85.64726811808717,
      88.02334376433502, 51.18291071161809, 24.062544326553432, 23.136168482231216,
      14.114810785131212, 24.39053088975774, 61.465321916045106, 25.57828639888557,
      36.535105934356494, 33.269557189632614, 60.01772290218303, 84.92955297071283,
      93.79489031120671
    ]
  }
] as const;

export const DEBT_ASSET_CATEGORIES = [
  "Constructions",
  "Machines et équipements",
  "Systèmes d’armes",
  "Droits de propriété intellectuelle"
] as const;

export const DEBT_ASSET_CATEGORY_LINES: readonly (readonly string[])[] = [
  ["Constructions"],
  ["Machines et", "équipements"],
  ["Systèmes", "d’armes"],
  ["Propriété", "intellectuelle"]
] as const;

export const DEBT_ASSET_STOCK_SERIES = [
  {
    key: "1996-2013",
    label: "1996/2013",
    values: [0.26915361392478654, 0.3114020372879258, 0.22285808595653966, 0.3775384740879921]
  },
  {
    key: "2013-2025",
    label: "2013/2025",
    values: [0.056262759679327035, -0.05787367652615305, 0.02120693481455249, 0.2682652513176842]
  }
] as const;

export type DebtAssetFamily = "constructions" | "equipment" | "weapons" | "intellectual-property";

export const DEBT_ASSET_BREAKDOWN = [
  {
    key: "housing",
    label: "Logements",
    labelLines: ["Logements"],
    family: "constructions",
    values: [0.02412660698669411, 0.011602992235760556]
  },
  {
    key: "non-residential-buildings",
    label: "Bâtiments non résidentiels",
    labelLines: ["Bâtiments", "non résidentiels"],
    family: "constructions",
    values: [0.016895053744928168, 0.0027677981480103142]
  },
  {
    key: "civil-engineering",
    label: "Ouvrages de génie civil",
    labelLines: ["Ouvrages de", "génie civil"],
    family: "constructions",
    values: [0.010586934922822033, 0.007012367553101306]
  },
  {
    key: "transport-equipment",
    label: "Matériels de transport",
    labelLines: ["Matériels de", "transport"],
    family: "equipment",
    values: [0.03710022433243343, 0.0002697227744026254]
  },
  {
    key: "ict-equipment",
    label: "Équipements TIC",
    labelLines: ["Équipements", "TIC"],
    family: "equipment",
    values: [0.022739857019945076, 0.054061094070784854]
  },
  {
    key: "other-machinery",
    label: "Autres machines et équipements",
    labelLines: ["Autres machines", "et équipements"],
    family: "equipment",
    values: [0.007894338331577044, -0.013571355301664201]
  },
  {
    key: "weapons-systems",
    label: "Systèmes d’armes",
    labelLines: ["Systèmes", "d’armes"],
    family: "weapons",
    values: [0.01190506144796899, 0.0017502964179769709]
  },
  {
    key: "research-development",
    label: "R&D",
    labelLines: ["R&D"],
    family: "intellectual-property",
    values: [0.015320104092068965, 0.015637513899831257]
  },
  {
    key: "software-databases",
    label: "Logiciels et bases de données",
    labelLines: ["Logiciels et", "bases de données"],
    family: "intellectual-property",
    values: [0.03134566536893102, 0.03873013402617697]
  },
  {
    key: "original-works",
    label: "Œuvres originales",
    labelLines: ["Œuvres", "originales"],
    family: "intellectual-property",
    values: [0.018286172477655738, 0.0007262397323180014]
  }
] as const;

export const DEBT_GDP_YEARS = [
  2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009,
  2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019,
  2020, 2021, 2022, 2023, 2024, 2025
] as const;

export const DEBT_GDP_SERIES = [
  {
    key: "france",
    label: "France",
    values: [73.31, 72.55, 76.22, 80.08, 81.82, 83.14, 78.21, 77.30, 83.52, 97.93, 101.31, 103.45, 111.41, 112.65, 120.81, 121.48, 124.99, 124.79, 122.72, 122.72, 144.67, 136.85, 115.50, 116.25, 115.56, 116.75]
  },
  {
    key: "italy",
    label: "Italie",
    values: [118.15, 116.95, 115.84, 113.61, 115.64, 118.42, 115.37, 110.77, 113.65, 126.39, 124.99, 118.62, 137.23, 144.57, 157.32, 157.78, 154.90, 151.99, 147.04, 154.40, 183.42, 170.35, 145.17, 147.53, 147.92, 148.75]
  },
  {
    key: "spain",
    label: "Espagne",
    values: [65.49, 60.92, 59.57, 54.92, 53.03, 50.44, 46.04, 42.27, 47.56, 62.65, 67.31, 78.19, 96.70, 110.76, 123.35, 120.30, 120.19, 118.48, 116.80, 119.74, 146.68, 139.30, 113.49, 111.21, 109.04, 106.64]
  },
  {
    key: "portugal",
    label: "Portugal",
    values: [67.58, 70.12, 72.37, 76.24, 81.10, 84.43, 83.43, 80.90, 85.01, 97.98, 105.78, 110.45, 138.33, 141.70, 151.78, 149.66, 145.38, 144.75, 137.33, 135.54, 156.59, 142.30, 114.25, 103.86, 99.12, 93.40]
  },
  {
    key: "united-kingdom",
    label: "Royaume-Uni",
    values: [37.55, 34.82, 35.34, 36.64, 39.67, 40.87, 41.89, 42.98, 50.55, 64.47, 75.52, 81.07, 84.09, 84.95, 86.51, 87.34, 87.25, 86.12, 85.58, 84.94, 104.79, 103.45, 97.49, 98.84, 99.87, 102.31]
  },
  {
    key: "japan",
    label: "Japon",
    values: [127.96, 133.16, 140.83, 149.05, 153.01, 153.20, 151.33, 151.43, 156.82, 175.52, 179.80, 194.17, 202.81, 205.79, 210.26, 212.72, 213.88, 213.37, 216.48, 218.09, 233.87, 232.23, 230.47, 218.13, 205.40, 197.52]
  },
  {
    key: "united-states",
    label: "États-Unis",
    values: [53.20, 53.19, 55.57, 58.69, 66.19, 65.53, 64.29, 64.71, 73.61, 86.82, 95.39, 99.76, 103.40, 104.74, 104.67, 105.17, 107.12, 106.10, 107.36, 108.50, 132.26, 124.79, 119.55, 121.79, 123.43, 125.92]
  }
] as const;
