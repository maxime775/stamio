import type { CSSProperties, ReactNode } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { DebtAssetStocksBarChart, DebtInvestmentLineChart } from "@/components/DebtPublicCharts";
import { fontFamilyMedium, fontFamilySemibold, palette } from "@/lib/design";

export function DebtPublicEditorial({ compact }: { compact: boolean }) {
  return (
    <View style={StyleSheet.flatten([styles.root, compact && styles.rootCompact])}>
      <EditorialHeading>La dette de la France</EditorialHeading>
      <EditorialParagraph>
        En 1996, la dette publique française représentait 60,6 % du PIB. Au deuxième trimestre 2026, elle atteint 119 %, soit une hausse de 58,4 points. Ce constat donne une mesure de l’endettement, mais il ne suffit pas à dire ce que la dette a produit.
      </EditorialParagraph>
      <EditorialParagraph>
        L’économiste Joseph E. Stiglitz rappelle dans <Text style={styles.italic}>Les routes de la liberté</Text> qu’une dette doit aussi être mise en regard des actifs qu’elle a permis de financer. Des dépenses consacrées aux infrastructures, à l’éducation ou à la technologie peuvent accroître la capacité productive future. Comme dans un bilan, le passif ne se lit donc pas sans examiner ce qui lui correspond à l’actif.
      </EditorialParagraph>

      <EditorialHeading>Regarder sous le capot</EditorialHeading>
      <EditorialParagraph>
        La formation brute de capital fixe, ou FBCF, mesure les acquisitions d’actifs fixes diminuées de leurs cessions. Bâtiments, infrastructures, machines ou logiciels entrent dans ce calcul dès lors qu’ils sont utilisés pendant plus d’un an. Pour les administrations publiques, la FBCF donne ainsi une première lecture de l’effort d’investissement.
      </EditorialParagraph>
      <EditorialParagraph>
        En prix courants, la FBCF des administrations publiques passe de 57 milliards d’euros en 1996 à 132,2 milliards en 2025, soit une hausse de 131,2 %. Cette progression intègre toutefois l’inflation. Une fois l’évolution des prix neutralisée, la hausse estimée en volume n’est plus que de 42,7 %, environ 1,2 % par an.
      </EditorialParagraph>
      <EditorialParagraph>
        La formation nette de capital fixe, ou FNCF, affine cette lecture en retranchant la consommation de capital fixe, c’est-à-dire l’usure et la dépréciation des actifs existants. Un investissement brut peut donc être important sans augmenter d’autant le stock de capital si l’essentiel sert à remplacer ce qui s’use.
      </EditorialParagraph>
      <EditorialParagraph>
        Selon la reconstruction présentée dans le document source, la FNCF réelle en volume recule de 6,2 % entre 1996 et 2025. Le point bas intervient en 2017 : sur 88,2 milliards d’euros d’investissement brut, 85,8 milliards correspondent à la consommation de capital fixe. Autrement dit, 97,3 % de la FBCF est alors absorbée par la dépréciation du capital existant.
      </EditorialParagraph>
      <EditorialParagraph>
        Entre 1996 et 2010, l’usure du capital représente en moyenne 80 % de l’investissement brut. Depuis 2010, cette part atteint 91 %. L’État et les autres administrations n’ont pas cessé d’investir, mais une part croissante de l’effort a servi à maintenir les capacités existantes plutôt qu’à accumuler du capital supplémentaire.
      </EditorialParagraph>

      <DebtInvestmentLineChart compact={compact} />

      <EditorialHeading>Pas tous logés à la même enseigne</EditorialHeading>
      <EditorialParagraph>
        Les flux d’investissement ne racontent qu’une partie de l’histoire. Il faut aussi observer les stocks pour savoir si l’effort consenti se traduit, au fil du temps, par une accumulation de capital public.
      </EditorialParagraph>
      <EditorialParagraph>
        Entre 1996 et 2013, les quatre grandes catégories d’actifs progressent en volume. La période 2013-2025 est beaucoup plus contrastée : les constructions augmentent de 5,6 %, les systèmes d’armes de 2,1 %, tandis que les machines et équipements reculent de 5,8 %. Au sein des constructions, les ouvrages de génie civil progressent de 8,7 %, contre seulement 3,4 % pour les bâtiments non résidentiels, parmi lesquels les écoles, universités et bâtiments hospitaliers.
      </EditorialParagraph>
      <EditorialParagraph>
        Les droits de propriété intellectuelle se distinguent avec une hausse de 26,8 %. Cette catégorie recouvre surtout les travaux de recherche et développement publics, dont le stock progresse de 20,5 %, ainsi que les logiciels et bases de données, en hausse de 57,8 %. Il s’agit donc moins d’achats de licences que de recherche scientifique et de production immatérielle capitalisées par la comptabilité nationale.
      </EditorialParagraph>

      <DebtAssetStocksBarChart compact={compact} />

      <EditorialHeading>Ce que les données permettent de conclure</EditorialHeading>
      <EditorialParagraph>
        Le capital public continue de s’accumuler, mais sa composition change. Les actifs immatériels progressent nettement, alors que l’accroissement du capital physique ralentit et que certaines catégories reculent.
      </EditorialParagraph>
      <EditorialParagraph>
        Affirmer que la hausse de la dette n’aurait financé aucun investissement serait excessif. Soutenir qu’elle s’est accompagnée d’une accumulation équivalente de richesse collective le serait tout autant. Les données mettent surtout en évidence un affaiblissement marqué de l’investissement net pendant les années 2010, suivi d’un redressement, et des trajectoires très inégales selon la nature des actifs.
      </EditorialParagraph>
    </View>
  );
}

function EditorialHeading({ children }: { children: ReactNode }) {
  if (Platform.OS === "web") return <h3 style={webHeadingStyle}>{children}</h3>;
  return <Text accessibilityRole="header" style={styles.heading}>{children}</Text>;
}

function EditorialParagraph({ children }: { children: ReactNode }) {
  return <Text style={styles.paragraph}>{children}</Text>;
}

const webHeadingStyle: CSSProperties = {
  color: palette.ink,
  fontFamily: fontFamilySemibold,
  fontSize: 17,
  fontWeight: "normal",
  lineHeight: "23px",
  margin: "14px 0 0",
  padding: 0
};

const styles = StyleSheet.create({
  root: { width: "100%", gap: 9 },
  rootCompact: { gap: 8 },
  heading: { color: palette.ink, fontFamily: fontFamilySemibold, fontSize: 17, lineHeight: 23, marginTop: 14 },
  paragraph: { color: palette.inkSecondary, fontSize: 14, lineHeight: 22 },
  italic: { fontFamily: fontFamilyMedium, fontStyle: "italic", color: palette.ink }
});
