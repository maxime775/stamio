import type { CSSProperties, ReactNode } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { DebtAssetStocksCharts, DebtGdpLineChart, DebtInvestmentLineChart } from "@/components/DebtPublicCharts";
import { fontFamilySemibold, palette } from "@/lib/design";

export function DebtPublicEditorial({ compact }: { compact: boolean }) {
  return (
    <View style={StyleSheet.flatten([styles.root, compact && styles.rootCompact])}>
      <EditorialParagraph>
        Il y a des sujets dont la complexité apparente laisse toute latitude à certains pour s’y engouffrer et dérouler paisiblement, souvent sans déclencher de contradictoire substantiel de la part du modérateur en plateau, un monologue qui relève plus de l’opinion personnelle que d’une analyse fondamentale et théorique du sujet en question.
      </EditorialParagraph>

      <EditorialHeading>Les actifs de la dette</EditorialHeading>
      <EditorialParagraph>
        Prenons un peu de recul. En 1996, la dette publique représentait 60.6% du PIB contre 119% en dernière lecture au 2ème trimestre 2026, soit une augmentation de 58.4 points sur la période. Une fois qu’on a dit ça on n’a pas dit grand-chose.
      </EditorialParagraph>
      <EditorialParagraph>
        Comme le rappelle Joseph E. Stiglitz, prix Nobel d’économie en 2001, dans son ouvrage « Les routes de la liberté » paru en 2024 : « […] on ne peut pas envisager une dette isolément, il faut savoir ce qu’elle nous a procuré. Si nous dépensons de l’argent dans les infrastructures, l’éducation ou la technologie, nous obtenons une économie plus productive ; ce sont des avantages qui compensent la dette. Dans le secteur privé, personne ne se contente de regarder la colonne « passif » du bilan ». En effet, toute analyse sur la dette doit mettre ce passif en regard des actifs auxquels il s’adosse, au risque de rendre une conclusion biaisée et creuse.
      </EditorialParagraph>

      <EditorialHeading>Suivre les flux</EditorialHeading>
      <EditorialParagraph>
        Ok M. Stiglitz, c’est parti. La notion de formation brute de capital fixe (FBCF) va nous servir de point d’entrée pour évaluer si l’augmentation de la dette a été orientée vers des investissements visant à améliorer le bien commun. La FBCF, oui Monsieur vous désirez ? Cette terminologie de comptabilité nationale, quelque peu obscure pour qui ne passe pas son temps sur le site de l’Insee, représente pour un agent économique (État ou assimilés, entreprises, ménages) le solde entre les acquisitions et les cessions d’actifs fixes (bâtiments, infrastructures, machines, logiciels...) sur l’année. Le fixe signifie seulement que l’actif en question doit avoir une durée de vie supérieure à un an. Pour un ménage, cela correspond au flux d’investissement qui permet d’augmenter son stock d’actifs. Si vous achetez un nouvel appartement ou réalisez des travaux de rénovation, sans céder d’autres actifs dans le même temps, alors votre patrimoine d’actifs en fin d’année sera plus important. C’est la même logique pour les autres agents économiques, même si bien évidemment le périmètre des actifs inclus dans ce calcul est élargi.
      </EditorialParagraph>
      <EditorialParagraph>
        Pour juger de l’appréciation du bien commun, on a regardé de façon isolée, l’évolution de la FBCF pour les administrations publiques (État central, collectivités territoriales…). Au premier abord, elle augmente de 131.2% (ou +2.9%/an) entre 1996 et 2025 pour passer de 57 Md€ à 132.2 Md€. Toutefois il s’agit d’une évolution en prix courants, c’est-à-dire qui prend en compte l’inflation dans son évolution. Tout le monde comprend aisément que l’inflation peut gonfler des chiffres qui autrement ne raconteraient pas la même histoire. Quand votre budget essence passe de 1000 € à 1200 € d’une année à l’autre pour une consommation strictement égale, vous n’avez pas acheté plus d’essence : vous l’avez simplement payée plus cher. Dès lors si l’on retranche l’inflation, la FBCF (réelle, en volume) sur la période augmente de 42.7%, soit au rythme de 1.2% par an.
      </EditorialParagraph>
      <EditorialParagraph>
        Et comme il faut plusieurs pièces pour assembler un puzzle, on arrive sur la deuxième notion importante, celle de Formation Nette de Capital Fixe (FNCF). La FNCF prend en compte la dépréciation (ou l’usure) des actifs (appelée consommation de capital fixe), ce qui rend la photo-finish beaucoup plus réaliste. Imaginez, une entreprise qui achète pour 10 M€ de nouvelles machines, et qui dans le même temps enregistre une usure annuelle de 3 M€ sur ses outils de production, son investissement net n’est en réalité que de 7 M€, le reste servant à compenser la dépréciation de son capital. C’est le même principe pour les administrations publiques.
      </EditorialParagraph>
      <EditorialParagraph>
        Il faut bien comprendre que le flux d’investissement brut (FBCF) agrège le déploiement de capitaux pour acquérir de nouveaux actifs mais aussi celui nécessaire à l’entretien des moyens existants (la maintenance face à l’usure théorique en quelque sorte).
      </EditorialParagraph>

      <DebtInvestmentLineChart compact={compact} />

      <EditorialParagraph>
        Ainsi, selon notre reconstruction, la FNCF (réelle, en volume) diminue de -6.2 % sur la période ce qui signifie que les investissements de remplacement ont grignoté une part croissante de l’investissement brut. Mais c’est surtout à partir de 2011 que l’évolution devient préoccupante. La FNCF s’effondre progressivement, jusqu’à atteindre un plancher en 2017. Cette année-là, sur 88.2 Md€ d’investissement brut (FBCF), 85.8 Md€ correspondent à la consommation de capital fixe. En d’autres termes, 97.3 % de l’investissement brut est absorbé comptablement par la dépréciation du capital existant. Ce n’est pas tant que l’État a cessé d’investir, mais qu’une partie considérable de son effort ne se traduit plus par une accumulation nette de capital. On court pour rester au même endroit.
      </EditorialParagraph>
      <EditorialParagraph>
        Entre 1996 et 2010, l'usure et le vieillissement du capital public représentaient, en moyenne, l'équivalent de 81 % des investissements réalisés chaque année. Entre 2011 et 2025, cette proportion grimpe à 91 %. Autrement dit, sur 100 € investis, seuls 9 € contribuent désormais à accroître le stock net de capital public, contre près de 19 € auparavant.
      </EditorialParagraph>

      <EditorialHeading>Pas tous logés à la même enseigne</EditorialHeading>
      <EditorialParagraph>
        À ce stade, notre analyse s’est concentrée sur les variations de flux d’investissement mais il nous faut toutefois regarder l’évolution des stocks pour tenter de conclure. C’est ce dernier volet qu’il revient d’analyser pour apprécier si l’investissement se convertit in fine en accumulation de capital permettant d’accroître le bien commun.
      </EditorialParagraph>

      <DebtAssetStocksCharts compact={compact} />

      <EditorialParagraph>
        La comparaison de deux périodes, 1996-2013 et 2013-2025, révèle une divergence assez intéressante. Jusqu'en 2013, toutes les grandes catégories d'actifs publics progressent. Entre 2013 et 2025, les constructions publiques augmentent de 5,6 % en volume estimé. Mais derrière cette moyenne se cachent des réalités différentes : +8,7 % pour les ouvrages de génie civil, contre seulement +3,4 % pour les bâtiments non résidentiels, qui comprennent notamment écoles, universités et bâtiments hospitaliers.
      </EditorialParagraph>
      <EditorialParagraph>
        Plus préoccupant encore, c’est la baisse de -5.8% de la catégorie « machines et équipements » entre 2013 et 2025, et plus particulièrement de la sous-catégorie « autres machines et équipements », car elle recouvre notamment les appareils médicaux des hôpitaux publics, les instruments scientifiques des laboratoires de recherche, les équipements techniques des établissements scolaires, ou encore les machines et installations professionnelles utilisées par les administrations. Une évolution qui suggère un affaiblissement du capital matériel disponible pour assurer les missions de service public. Si les investissements ne compensent plus la dépréciation des équipements existants, les administrations publiques voient progressivement s'éroder une partie de leur capital matériel.
      </EditorialParagraph>
      <EditorialParagraph>
        À l’inverse il y a la propriété intellectuelle, dont le stock net augmente de 26,8 %. C’est la progression proportionnelle la plus importante parmi nos quatre grandes catégories d’actifs. Derrière cette appellation quelque peu abstraite, on retrouve principalement la recherche et développement publique, dont le stock progresse de 20,5 %, et les logiciels et bases de données, en hausse de 57,8 %.
      </EditorialParagraph>
      <EditorialParagraph>
        N’imaginons pas pour autant l’État engloutissant des milliards en licences Microsoft. L'essentiel de ce capital immatériel correspond aux travaux de recherche scientifique capitalisés par la comptabilité nationale, notamment au sein des organismes publics de recherche et des universités ainsi qu’au développement du capital numérique des administrations.
      </EditorialParagraph>
      <EditorialParagraph>
        En somme, le capital public ne cesse pas de s'accumuler, il s'accumule autrement. Les actifs immatériels poursuivent leur progression tandis que l’accroissement du capital physique ralentit fortement. Affirmer que l’augmentation de la dette n’aurait financé aucun investissement serait manifestement excessif. Mais prétendre que cette hausse de l’endettement s’est accompagnée d’une accumulation équivalente de richesse collective serait tout aussi hasardeux.
      </EditorialParagraph>
      <EditorialParagraph>
        Nos résultats mettent surtout en évidence un affaiblissement marqué de l’investissement net pendant les années 2010, suivi d’un redressement, et une accumulation de capital très inégale selon la nature des actifs.
      </EditorialParagraph>

      <EditorialHeading>L’endettement sans fin</EditorialHeading>
      <EditorialParagraph>
        Il y a de toute évidence un changement d’échelle et de nature entre l’homme et l’État, ce qui lui confère des attributs particuliers qui modifient fondamentalement son rapport à la dette. Pour nous autres particuliers, l’endettement doit être maîtrisé et tout emballement malvenu est contrôlé et borné par les autorisations bancaires qui sont accordées en amont.
      </EditorialParagraph>
      <EditorialParagraph>
        Ceci pour une raison somme toute limpide : nous sommes de pauvres mortels alors que l’État jouit du principe de continuité et transcende les générations. Les gouvernants et les citoyens passent, mais l'État demeure. C’est cela qui lui permet de se financer sur les marchés obligataires sans peine, alors même que son endettement croît au-delà de ses ressources. En effet, lorsque le gestionnaire de la trésorerie de l'État (Agence France Trésor) cherche des financements sur le marché en émettant de la dette, les taux de couverture depuis 2010 sont en moyenne de 2.7x. Autrement dit, la demande des investisseurs est 2.7x supérieure aux montants proposés.
      </EditorialParagraph>
      <EditorialParagraph>
        Dès lors, l’augmentation de la dette est-elle vraiment un problème si nous trouvons toujours des contreparties pour l’acheter ? Dans l’absolu, non. Néanmoins, le fonctionnement interdépendant des marchés contraint implicitement la France à une certaine rigueur dans ses finances.
      </EditorialParagraph>
      <EditorialParagraph>
        Aussi entend-on dans le débat public l’idée d’une possible annulation de la dette. Si elle peut sembler séduisante sur le papier, cette idée relève davantage du fantasme. Annuler la dette détenue par la Banque de France effacerait bien les obligations inscrites à son actif, mais pas la monnaie créée pour les acquérir, qui resterait détenue par le secteur privé et inscrite à son passif. Autrement dit, on déplacerait le coût plutôt qu’on ne ferait réellement disparaître la dette.
      </EditorialParagraph>
      <EditorialParagraph>
        Il est tout à fait possible de s’opposer au fonctionnement du système capitaliste mais vouloir s’en affranchir unilatéralement n’est pas une solution viable et encore moins pérenne. De la même manière chacun a le droit d’être contre ou de questionner la théorie de la relativité générale. Toujours est-il qu’en sautant par la fenêtre, la gravité vous ramènera à la réalité (ou peut-être pas).
      </EditorialParagraph>

      <DebtGdpLineChart compact={compact} />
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
  paragraph: { color: palette.inkSecondary, fontSize: 14, lineHeight: 22 }
});
