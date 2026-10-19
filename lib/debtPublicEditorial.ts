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

export const DEBT_GDP_SOURCE_NOTES = [
  {
    countries: ["France", "Italie", "Espagne", "Portugal"],
    publisher: "Eurostat",
    dataset: "gov_10dd_edpt1 (A.PC_GDP.S13.GD)",
    definition: "Dette brute consolidée des administrations publiques au sens de Maastricht/EDP, à la valeur nominale et en fin d’année, en % du PIB ; instruments AF.2, AF.3 et AF.4.",
    coverage: "2000–2025"
  },
  {
    countries: ["Royaume-Uni"],
    publisher: "Office for National Statistics",
    dataset: "YEQJ",
    definition: "General government gross consolidated debt as a percentage of GDP (Maastricht, ESA 2010), observation annuelle de fin d’année.",
    coverage: "2000–2025"
  },
  {
    countries: ["États-Unis"],
    publisher: "FRED / Fonds monétaire international",
    dataset: "USAGGXWDGGDP",
    definition: "General government gross debt, en % du PIB de l’exercice budgétaire, fréquence annuelle non corrigée des variations saisonnières.",
    coverage: "2001–2025 ; 2025 est une projection du FMI"
  },
  {
    countries: ["Japon"],
    publisher: "Fonds monétaire international",
    dataset: "WEO avril 2026, GGXWDG_NGDP",
    definition: "Dette brute consolidée des administrations publiques à la valeur faciale, en % du PIB et en fin d’année ; définition japonaise révisée par le FMI en avril 2026.",
    coverage: "2000–2025 ; 2025 est une estimation du FMI"
  }
] as const;

export const FRANCE_DEBT_GDP_Q2_2026 = {
  label: "T2 2026",
  value: 119.0,
  publisher: "Insee",
  publication: "Informations rapides n° 239, Dette trimestrielle de Maastricht des administrations publiques",
  definition: "Dette publique au sens de Maastricht à la fin du deuxième trimestre 2026, en % du PIB. Ce point n’est pas une observation annuelle."
} as const;

export const DEBT_GDP_SERIES = [
  {
    key: "france",
    label: "France",
    values: [59.7, 59.3, 61.3, 65.4, 66.9, 68.2, 65.4, 65.5, 69.8, 84.1, 86.3, 88.7, 91.7, 94.6, 96.2, 97.0, 98.1, 98.8, 98.5, 98.2, 114.9, 112.8, 111.4, 109.5, 112.6, 115.6]
  },
  {
    key: "italy",
    label: "Italie",
    values: [108.7, 108.5, 105.9, 105.1, 104.7, 106.2, 106.3, 103.5, 105.8, 116.1, 118.8, 119.1, 125.9, 131.9, 134.8, 134.8, 134.2, 133.7, 134.2, 133.9, 154.4, 145.8, 138.4, 133.9, 134.7, 137.1]
  },
  {
    key: "spain",
    label: "Espagne",
    values: [57.8, 54.1, 51.2, 47.7, 45.3, 42.4, 39.0, 35.7, 39.6, 53.1, 60.3, 69.5, 89.6, 100.0, 104.4, 102.5, 102.0, 101.2, 99.8, 97.7, 119.3, 115.7, 109.3, 105.2, 101.6, 100.7]
  },
  {
    key: "portugal",
    label: "Portugal",
    values: [54.2, 57.4, 60.0, 63.9, 67.1, 72.2, 73.7, 72.7, 75.5, 87.6, 99.9, 114.0, 128.6, 130.8, 132.5, 131.0, 131.2, 126.0, 121.1, 116.1, 134.1, 123.9, 111.2, 96.9, 93.5, 89.7]
  },
  {
    key: "united-kingdom",
    label: "Royaume-Uni",
    values: [37.5, 34.8, 35.3, 36.6, 39.7, 40.9, 41.9, 43.0, 50.6, 64.5, 75.5, 81.1, 84.1, 84.9, 86.5, 87.3, 87.2, 86.2, 85.7, 85.0, 104.9, 103.4, 97.4, 98.8, 99.9, 102.4]
  },
  {
    key: "japan",
    label: "Japon",
    values: [118.497727, 126.843393, 134.627309, 140.241884, 148.839213, 153.434511, 152.10211, 150.448499, 153.61769, 172.85836, 178.578865, 190.564071, 197.143796, 201.166293, 203.645329, 200.144753, 202.145185, 203.111168, 203.720561, 206.325917, 228.771105, 222.683591, 227.83119, 220.302098, 214.487076, 206.525122]
  },
  {
    key: "united-states",
    label: "États-Unis",
    values: [null, 53.485146, 55.859494, 58.956116, 66.437879, 65.77721, 64.530596, 64.948132, 73.844359, 87.071325, 95.651112, 100.02718, 103.667139, 105.014782, 104.941832, 105.442465, 107.405426, 106.402848, 107.653427, 108.784685, 132.551502, 125.047912, 119.145464, 119.962799, 122.269666, 123.886351]
  }
] as const;
