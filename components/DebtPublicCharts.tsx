import { memo, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View, type GestureResponderEvent, type ViewProps } from "react-native";
import Svg, { Circle, Defs, G, Line, Path, Pattern, Rect, Text as SvgText, TSpan } from "react-native-svg";
import { fontFamily, fontFamilyMedium, fontFamilySemibold, palette, radius, STAMIO_CORE_COLORS, STAMIO_GLOBAL_UI_COLORS } from "@/lib/design";
import {
  DEBT_ASSET_BREAKDOWN,
  DEBT_ASSET_CATEGORIES,
  DEBT_ASSET_CATEGORY_LINES,
  DEBT_ASSET_STOCK_SERIES,
  DEBT_GDP_SERIES,
  DEBT_GDP_YEARS,
  FRANCE_DEBT_GDP_Q2_2026,
  DEBT_INVESTMENT_SERIES,
  DEBT_INVESTMENT_YEARS,
  type DebtAssetFamily,
  type DebtInvestmentFamily
} from "@/lib/debtPublicEditorial";
import { LEGACY_THEME_COLORS, RESERVE_THEME_COLORS } from "@/lib/stamioColors";

type WebMouseEvent = {
  nativeEvent?: { offsetX?: number; offsetY?: number };
  clientX?: number;
  clientY?: number;
  currentTarget?: { getBoundingClientRect?: () => { left: number; top: number } };
};

type ChartTooltipRow = { key: string; label: string; value: string; color: string; dashed?: boolean; striped?: boolean };

const FBCF_COLOR = STAMIO_GLOBAL_UI_COLORS.petroleumBlue;
const FNCF_COLOR = STAMIO_CORE_COLORS.editorialAmber;
const TOOLTIP_ESTIMATED_WIDTH = 230;
const ASSET_FAMILIES: readonly DebtAssetFamily[] = ["constructions", "equipment", "weapons", "intellectual-property"];
const FRANCE_DEBT_COLOR = "#D0CCD0";
const DEBT_SERIES_COLORS = [
  FRANCE_DEBT_COLOR,
  STAMIO_CORE_COLORS.editorialAmber,
  LEGACY_THEME_COLORS.societe,
  LEGACY_THEME_COLORS.sport,
  RESERVE_THEME_COLORS.international,
  RESERVE_THEME_COLORS.science,
  RESERVE_THEME_COLORS.sante
] as const;
// Eurostat gov_10q_ggdebt (Q.PC_GDP.S13.GD), provisional observations for 2026-Q1.
const DEBT_GDP_Q1_2026 = [
  { key: "italy", label: "Italie", value: 138.9 },
  { key: "spain", label: "Espagne", value: 101.6 },
  { key: "portugal", label: "Portugal", value: 91.0 }
] as const;

export const DebtInvestmentLineChart = memo(function DebtInvestmentLineChart({ compact }: { compact: boolean }) {
  const [width, setWidth] = useState(720);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const chartHeight = compact ? 292 : 332;
  const pad = { left: 43, right: 14, top: 16, bottom: 34 };
  const plotWidth = Math.max(1, width - pad.left - pad.right);
  const plotHeight = Math.max(1, chartHeight - pad.top - pad.bottom);
  const xForIndex = (index: number) => pad.left + (index / Math.max(1, DEBT_INVESTMENT_YEARS.length - 1)) * plotWidth;
  const yFor = (value: number) => pad.top + plotHeight - (Math.min(250, Math.max(0, value)) / 250) * plotHeight;
  const activeX = activeIndex === null ? null : xForIndex(activeIndex);
  const xTicks = compact ? [0, 7, 14, 21, 29] : [0, 5, 10, 15, 20, 25, 29];
  const tooltipRows: ChartTooltipRow[] = activeIndex === null ? [] : DEBT_INVESTMENT_SERIES.map((series) => ({
    key: series.key,
    label: series.label,
    value: formatIndex(series.values[activeIndex]),
    color: getFamilyColor(series.family),
    dashed: series.mode === "volume"
  }));

  function selectAt(locationX: number, locationY: number) {
    if (locationX < pad.left || locationX > width - pad.right || locationY < pad.top || locationY > chartHeight - pad.bottom) {
      setActiveIndex(null);
      return;
    }
    const ratio = Math.min(1, Math.max(0, (locationX - pad.left) / plotWidth));
    setActiveIndex(Math.round(ratio * (DEBT_INVESTMENT_YEARS.length - 1)));
  }

  const pointerProps = getPointerProps(selectAt, () => setActiveIndex(null));

  return (
    <ChartFrame
      nativeID="debt-investment-chart"
      title="Évolution de l’investissement public brut et net"
      subtitle="Indice base 100 en 1996 — prix courants vs volumes"
      hint={Platform.OS === "web" ? "Survolez les courbes" : "Touchez les courbes"}
      accessibilityLabel="Graphique de l’évolution de l’investissement public brut et net, en indice base 100, de 1996 à 2025"
    >
      <View style={StyleSheet.flatten([styles.chartShell, { height: chartHeight }])} onLayout={(event) => setWidth(Math.max(240, Math.floor(event.nativeEvent.layout.width)))}>
        <Svg width="100%" height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
          {[0, 50, 100, 150, 200, 250].map((tick) => (
            <G key={tick}>
              <Line x1={pad.left} x2={width - pad.right} y1={yFor(tick)} y2={yFor(tick)} stroke="rgba(148,163,184,0.13)" strokeWidth={1} />
              <SvgText x={4} y={yFor(tick) + 4} fill="#718096" fontFamily={fontFamily} fontSize={10}>{tick}</SvgText>
            </G>
          ))}
          {xTicks.map((index) => (
            <SvgText
              key={DEBT_INVESTMENT_YEARS[index]}
              x={xForIndex(index)}
              y={chartHeight - 10}
              textAnchor={index === 0 ? "start" : index === DEBT_INVESTMENT_YEARS.length - 1 ? "end" : "middle"}
              fill={palette.muted}
              fontFamily={fontFamily}
              fontSize={10}
            >
              {DEBT_INVESTMENT_YEARS[index]}
            </SvgText>
          ))}
          {DEBT_INVESTMENT_SERIES.map((series) => {
            const path = series.values.map((value, index) => `${index === 0 ? "M" : "L"}${xForIndex(index)},${yFor(value)}`).join(" ");
            return (
              <Path
                key={series.key}
                d={path}
                fill="none"
                stroke={getFamilyColor(series.family)}
                strokeWidth={series.mode === "nominal" ? 2.4 : 2.1}
                strokeDasharray={series.mode === "volume" ? "7 6" : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={series.mode === "nominal" ? 1 : 0.82}
              />
            );
          })}
          {activeX !== null ? <Line x1={activeX} x2={activeX} y1={pad.top} y2={chartHeight - pad.bottom} stroke="rgba(220,229,255,0.48)" strokeWidth={1} strokeDasharray="4 5" /> : null}
          {activeIndex !== null ? DEBT_INVESTMENT_SERIES.map((series) => (
            <Circle
              key={`${series.key}-active`}
              cx={activeX ?? 0}
              cy={yFor(series.values[activeIndex])}
              r={3.6}
              fill={getFamilyColor(series.family)}
              stroke={palette.surface}
              strokeWidth={1.5}
            />
          )) : null}
        </Svg>
        <View {...pointerProps} onTouchStart={(event) => selectFromTouch(event, selectAt)} onTouchMove={(event) => selectFromTouch(event, selectAt)} style={styles.pointerLayer} />
        {activeIndex !== null && activeX !== null ? (
          <ChartTooltip x={activeX} width={width} heading={String(DEBT_INVESTMENT_YEARS[activeIndex])} rows={tooltipRows} />
        ) : null}
      </View>
      <View style={styles.legend}>
        {DEBT_INVESTMENT_SERIES.map((series) => (
          <View key={series.key} style={styles.legendItem}>
            <Svg width={19} height={8} viewBox="0 0 19 8">
              <Line x1={0} x2={19} y1={4} y2={4} stroke={getFamilyColor(series.family)} strokeWidth={2} strokeDasharray={series.mode === "volume" ? "6 5" : undefined} />
            </Svg>
            <Text style={styles.legendText}>{series.label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.caption}>Les séries en volume sont des estimations par actif.</Text>
    </ChartFrame>
  );
});

export const DebtAssetStocksCharts = memo(function DebtAssetStocksCharts({ compact }: { compact: boolean }) {
  return (
    <View nativeID="debt-assets-chart" style={styles.assetChartsGroup}>
      <DebtAssetOverviewChart compact={compact} />
      <View accessible={false} style={styles.decompositionLink}>
        <View style={styles.decompositionRule} />
        <Text style={styles.decompositionLabel}>↓ Décomposition par actif</Text>
        <View style={styles.decompositionRule} />
      </View>
      <DebtAssetBreakdownChart compact={compact} />
    </View>
  );
});

function DebtAssetOverviewChart({ compact }: { compact: boolean }) {
  const [width, setWidth] = useState(720);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const chartHeight = compact ? 356 : 330;
  const pad = { left: 43, right: 14, top: 18, bottom: compact ? 86 : 74 };
  const plotWidth = Math.max(1, width - pad.left - pad.right);
  const plotHeight = Math.max(1, chartHeight - pad.top - pad.bottom);
  const minValue = -10;
  const maxValue = 40;
  const yFor = (value: number) => pad.top + ((maxValue - value) / (maxValue - minValue)) * plotHeight;
  const groupWidth = plotWidth / DEBT_ASSET_CATEGORIES.length;
  const barGap = compact ? 3 : 5;
  const barWidth = Math.min(compact ? 20 : 27, Math.max(12, (groupWidth - 22) / 2));
  const xForGroup = (index: number) => pad.left + groupWidth * index + groupWidth / 2;
  const activeX = activeIndex === null ? null : xForGroup(activeIndex);
  const tooltipRows: ChartTooltipRow[] = activeIndex === null ? [] : DEBT_ASSET_STOCK_SERIES.map((series, seriesIndex) => ({
    key: series.key,
    label: series.label,
    value: formatPercent(series.values[activeIndex]),
    color: getAssetFamilyColor(ASSET_FAMILIES[activeIndex]),
    striped: seriesIndex === 0
  }));

  function selectAt(locationX: number, locationY: number) {
    if (locationX < pad.left || locationX > width - pad.right || locationY < pad.top || locationY > chartHeight - pad.bottom) {
      setActiveIndex(null);
      return;
    }
    const index = Math.min(DEBT_ASSET_CATEGORIES.length - 1, Math.max(0, Math.floor((locationX - pad.left) / groupWidth)));
    setActiveIndex(index);
  }

  const pointerProps = getPointerProps(selectAt, () => setActiveIndex(null));
  const zeroY = yFor(0);

  return (
    <ChartFrame
      nativeID="debt-assets-overview-chart"
      title="Évolution des stocks en volume par catégorie d’actifs"
      subtitle="Niveau 1 — grandes catégories"
      hint={Platform.OS === "web" ? "Survolez les barres" : "Touchez les barres"}
      accessibilityLabel="Histogramme comparant l’évolution des quatre grandes catégories d’actifs publics de 1996 à 2013 et de 2013 à 2025"
    >
      <View style={StyleSheet.flatten([styles.chartShell, { height: chartHeight }])} onLayout={(event) => setWidth(Math.max(240, Math.floor(event.nativeEvent.layout.width)))}>
        <Svg width="100%" height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
          <AssetPatternDefs prefix="debt-overview" />
          {[-10, 0, 10, 20, 30, 40].map((tick) => (
            <G key={tick}>
              <Line x1={pad.left} x2={width - pad.right} y1={yFor(tick)} y2={yFor(tick)} stroke={tick === 0 ? "rgba(220,229,255,0.36)" : "rgba(148,163,184,0.13)"} strokeWidth={tick === 0 ? 1.2 : 1} />
              <SvgText x={3} y={yFor(tick) + 4} fill="#718096" fontFamily={fontFamily} fontSize={10}>{tick}%</SvgText>
            </G>
          ))}
          {DEBT_ASSET_CATEGORIES.map((category, categoryIndex) => {
            const familyColor = getAssetFamilyColor(ASSET_FAMILIES[categoryIndex]);
            return (
              <G key={category}>
                {DEBT_ASSET_STOCK_SERIES.map((series, seriesIndex) => {
                  const value = series.values[categoryIndex] * 100;
                  const x = xForGroup(categoryIndex) + (seriesIndex === 0 ? -barWidth - barGap / 2 : barGap / 2);
                  const y = value >= 0 ? yFor(value) : zeroY;
                  const height = Math.max(1, Math.abs(yFor(value) - zeroY));
                  return (
                    <Rect
                      key={series.key}
                      x={x}
                      y={y}
                      width={barWidth}
                      height={height}
                      rx={2}
                      fill={seriesIndex === 0 ? assetPatternUrl("debt-overview", ASSET_FAMILIES[categoryIndex]) : familyColor}
                      opacity={activeIndex === null || activeIndex === categoryIndex ? 1 : 0.36}
                    />
                  );
                })}
                <Line x1={xForGroup(categoryIndex) - Math.min(groupWidth * 0.32, 34)} x2={xForGroup(categoryIndex) + Math.min(groupWidth * 0.32, 34)} y1={chartHeight - pad.bottom + 7} y2={chartHeight - pad.bottom + 7} stroke={familyColor} strokeWidth={2} strokeLinecap="round" />
                <SvgText x={xForGroup(categoryIndex)} y={chartHeight - pad.bottom + 24} textAnchor="middle" fill={palette.muted} fontFamily={fontFamily} fontSize={compact ? 9 : 10}>
                  {DEBT_ASSET_CATEGORY_LINES[categoryIndex].map((line, lineIndex) => (
                    <TSpan key={line} x={xForGroup(categoryIndex)} dy={lineIndex === 0 ? 0 : 13}>{line}</TSpan>
                  ))}
                </SvgText>
              </G>
            );
          })}
          {activeX !== null ? <Line x1={activeX} x2={activeX} y1={pad.top} y2={chartHeight - pad.bottom} stroke="rgba(220,229,255,0.4)" strokeWidth={1} strokeDasharray="4 5" /> : null}
        </Svg>
        <View {...pointerProps} onTouchStart={(event) => selectFromTouch(event, selectAt)} onTouchMove={(event) => selectFromTouch(event, selectAt)} style={styles.pointerLayer} />
        {activeIndex !== null && activeX !== null ? (
          <ChartTooltip x={activeX} width={width} heading={DEBT_ASSET_CATEGORIES[activeIndex]} rows={tooltipRows} />
        ) : null}
      </View>
      <PeriodLegend />
      <Text style={styles.caption}>Variation du stock net en volume estimé. Une valeur négative traduit un recul sur la période.</Text>
    </ChartFrame>
  );
}

function DebtAssetBreakdownChart({ compact }: { compact: boolean }) {
  const [width, setWidth] = useState(720);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const chartHeight = compact ? 552 : 512;
  const pad = { left: compact ? 116 : 154, right: 18, top: 34, bottom: 34 };
  const minValue = -2;
  const maxValue = 6;
  const plotWidth = Math.max(1, width - pad.left - pad.right);
  const rowHeight = compact ? 38 : 34;
  const groupGap = compact ? 27 : 25;
  const groupStartIndexes = [0, 3, 6, 7] as const;
  const familyLabels = DEBT_ASSET_CATEGORIES;
  const xFor = (value: number) => pad.left + ((value - minValue) / (maxValue - minValue)) * plotWidth;
  const groupIndexForRow = (index: number) => index < 3 ? 0 : index < 6 ? 1 : index < 7 ? 2 : 3;
  const yForRow = (index: number) => pad.top + index * rowHeight + groupIndexForRow(index) * groupGap + rowHeight / 2;
  const zeroX = xFor(0);
  const activeY = activeIndex === null ? null : yForRow(activeIndex);
  const activeItem = activeIndex === null ? null : DEBT_ASSET_BREAKDOWN[activeIndex];
  const tooltipRows: ChartTooltipRow[] = activeItem === null ? [] : DEBT_ASSET_STOCK_SERIES.map((series, seriesIndex) => ({
    key: `${activeItem.key}-${series.key}`,
    label: series.label,
    value: formatPercent(activeItem.values[seriesIndex]),
    color: getAssetFamilyColor(activeItem.family),
    striped: seriesIndex === 0
  }));

  function selectAt(locationX: number, locationY: number) {
    if (locationX < 0 || locationX > width || locationY < pad.top - 8 || locationY > chartHeight - pad.bottom) {
      setActiveIndex(null);
      return;
    }
    const candidates = DEBT_ASSET_BREAKDOWN.map((_, index) => ({ index, distance: Math.abs(yForRow(index) - locationY) }));
    const nearest = candidates.reduce((best, current) => current.distance < best.distance ? current : best);
    setActiveIndex(nearest.distance <= rowHeight * 0.62 ? nearest.index : null);
  }

  const pointerProps = getPointerProps(selectAt, () => setActiveIndex(null));

  return (
    <ChartFrame
      nativeID="debt-assets-breakdown-chart"
      title="Décomposition des stocks par actif"
      subtitle="Niveau 2 — rythme annuel moyen en volume estimé"
      hint={Platform.OS === "web" ? "Survolez les lignes" : "Touchez les lignes"}
      accessibilityLabel="Histogramme décomposant les quatre familles d’actifs publics en dix sous-catégories"
    >
      <View style={StyleSheet.flatten([styles.chartShell, { height: chartHeight }])} onLayout={(event) => setWidth(Math.max(240, Math.floor(event.nativeEvent.layout.width)))}>
        <Svg width="100%" height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
          <AssetPatternDefs prefix="debt-breakdown" />
          {[-2, 0, 2, 4, 6].map((tick) => (
            <G key={tick}>
              <Line x1={xFor(tick)} x2={xFor(tick)} y1={pad.top - 12} y2={chartHeight - pad.bottom} stroke={tick === 0 ? "rgba(220,229,255,0.36)" : "rgba(148,163,184,0.13)"} strokeWidth={tick === 0 ? 1.2 : 1} />
              <SvgText x={xFor(tick)} y={chartHeight - 10} textAnchor="middle" fill="#718096" fontFamily={fontFamily} fontSize={10}>{tick}%</SvgText>
            </G>
          ))}
          {groupStartIndexes.map((startIndex, familyIndex) => {
            const family = ASSET_FAMILIES[familyIndex];
            const y = yForRow(startIndex) - rowHeight / 2 - 9;
            return (
              <G key={family}>
                <Line x1={5} x2={13} y1={y - 3} y2={y - 3} stroke={getAssetFamilyColor(family)} strokeWidth={3} strokeLinecap="round" />
                <SvgText x={19} y={y} fill={getAssetFamilyColor(family)} fontFamily={fontFamilySemibold} fontSize={compact ? 9 : 10}>{familyLabels[familyIndex]}</SvgText>
              </G>
            );
          })}
          {DEBT_ASSET_BREAKDOWN.map((item, itemIndex) => {
            const y = yForRow(itemIndex);
            const color = getAssetFamilyColor(item.family);
            return (
              <G key={item.key} opacity={activeIndex === null || activeIndex === itemIndex ? 1 : 0.38}>
                <SvgText x={8} y={y - (item.labelLines.length > 1 ? 4 : -3)} fill={palette.muted} fontFamily={fontFamily} fontSize={compact ? 8.5 : 9.5}>
                  {item.labelLines.map((line, lineIndex) => (
                    <TSpan key={line} x={8} dy={lineIndex === 0 ? 0 : 11}>{line}</TSpan>
                  ))}
                </SvgText>
                {item.values.map((rawValue, seriesIndex) => {
                  const value = rawValue * 100;
                  const endX = xFor(value);
                  return (
                    <Rect
                      key={`${item.key}-${DEBT_ASSET_STOCK_SERIES[seriesIndex].key}`}
                      x={Math.min(zeroX, endX)}
                      y={y + (seriesIndex === 0 ? -9 : 2)}
                      width={Math.max(1, Math.abs(endX - zeroX))}
                      height={7}
                      rx={2}
                      fill={seriesIndex === 0 ? assetPatternUrl("debt-breakdown", item.family) : color}
                    />
                  );
                })}
              </G>
            );
          })}
          {activeY !== null ? <Line x1={0} x2={width} y1={activeY} y2={activeY} stroke="rgba(220,229,255,0.3)" strokeWidth={1} strokeDasharray="4 5" /> : null}
        </Svg>
        <View {...pointerProps} onTouchStart={(event) => selectFromTouch(event, selectAt)} onTouchMove={(event) => selectFromTouch(event, selectAt)} style={styles.pointerLayer} />
        {activeItem !== null && activeY !== null ? (
          <ChartTooltip x={xFor(Math.max(...activeItem.values.map((value) => value * 100)))} width={width} top={Math.min(chartHeight - 92, Math.max(8, activeY - 38))} heading={activeItem.label} rows={tooltipRows} />
        ) : null}
      </View>
      <PeriodLegend />
      <Text style={styles.caption}>Chaque couleur reprend la famille du niveau 1. Valeurs exprimées en rythme annuel moyen.</Text>
    </ChartFrame>
  );
}

function PeriodLegend() {
  return (
    <View style={styles.legend}>
      {DEBT_ASSET_STOCK_SERIES.map((series, index) => (
        <View key={series.key} style={styles.legendItem}>
          {index === 0 ? <StripedSwatch color={palette.ink} /> : <View style={styles.legendPeriod} />}
          <Text style={styles.legendText}>{series.label}</Text>
        </View>
      ))}
    </View>
  );
}

function AssetPatternDefs({ prefix }: { prefix: string }) {
  return (
    <Defs>
      {ASSET_FAMILIES.map((family) => {
        const color = getAssetFamilyColor(family);
        return (
          <Pattern key={family} id={assetPatternId(prefix, family)} width={8} height={8} patternUnits="userSpaceOnUse">
            <Rect width={8} height={8} fill={color} opacity={0.18} />
            <Line x1={0} y1={8} x2={8} y2={0} stroke={color} strokeWidth={2} opacity={0.94} />
            <Line x1={-4} y1={4} x2={4} y2={-4} stroke={color} strokeWidth={2} opacity={0.94} />
            <Line x1={4} y1={12} x2={12} y2={4} stroke={color} strokeWidth={2} opacity={0.94} />
          </Pattern>
        );
      })}
    </Defs>
  );
}

function StripedSwatch({ color, compact = false }: { color: string; compact?: boolean }) {
  const width = compact ? 9 : 18;
  const height = compact ? 9 : 7;
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <Pattern id="period-stripes" width={6} height={6} patternUnits="userSpaceOnUse">
          <Rect width={6} height={6} fill={color} opacity={0.16} />
          <Line x1={0} y1={6} x2={6} y2={0} stroke={color} strokeWidth={1.6} />
          <Line x1={-3} y1={3} x2={3} y2={-3} stroke={color} strokeWidth={1.6} />
          <Line x1={3} y1={9} x2={9} y2={3} stroke={color} strokeWidth={1.6} />
        </Pattern>
      </Defs>
      <Rect width={width} height={height} rx={2} fill="url(#period-stripes)" />
    </Svg>
  );
}

function assetPatternId(prefix: string, family: DebtAssetFamily) {
  return `${prefix}-${family}-stripes`;
}

function assetPatternUrl(prefix: string, family: DebtAssetFamily) {
  return `url(#${assetPatternId(prefix, family)})`;
}

export const DebtGdpLineChart = memo(function DebtGdpLineChart({ compact }: { compact: boolean }) {
  const [width, setWidth] = useState(720);
  const [activePeriod, setActivePeriod] = useState<number | "q1-2026" | "france-q2-2026" | null>(null);
  const [highlightedSeriesKey, setHighlightedSeriesKey] = useState<string | null>(null);
  const chartHeight = compact ? 334 : 374;
  const pad = { left: 43, right: 14, top: 16, bottom: 34 };
  const plotWidth = Math.max(1, width - pad.left - pad.right);
  const quarterPointX = width - pad.right - 3;
  const annualPlotWidth = Math.max(1, plotWidth - (compact ? 72 : 90));
  const q1PointX = pad.left + annualPlotWidth + (quarterPointX - pad.left - annualPlotWidth) * 0.5;
  const plotHeight = Math.max(1, chartHeight - pad.top - pad.bottom);
  const xForIndex = (index: number) => pad.left + (index / Math.max(1, DEBT_GDP_YEARS.length - 1)) * annualPlotWidth;
  const yFor = (value: number) => pad.top + plotHeight - (Math.min(260, Math.max(0, value)) / 260) * plotHeight;
  const activeX = activePeriod === null
    ? null
    : activePeriod === "france-q2-2026"
      ? quarterPointX
      : activePeriod === "q1-2026"
        ? q1PointX
        : xForIndex(activePeriod);
  const xTicks = compact ? [0, 6, 12, 18, 25] : [0, 4, 8, 12, 16, 20, 25];
  const tooltipRows: ChartTooltipRow[] = activePeriod === null
    ? []
    : activePeriod === "france-q2-2026"
      ? [{ key: "france-q2-2026", label: "France", value: formatDebtPercent(FRANCE_DEBT_GDP_Q2_2026.value), color: DEBT_SERIES_COLORS[0] }]
      : activePeriod === "q1-2026"
        ? DEBT_GDP_Q1_2026.map((point) => ({
            key: `${point.key}-q1-2026`,
            label: point.label,
            value: formatDebtPercent(point.value),
            color: DEBT_SERIES_COLORS[DEBT_GDP_SERIES.findIndex((series) => series.key === point.key)]
          }))
        : DEBT_GDP_SERIES.map((series, index) => ({
            key: series.key,
            label: series.label,
            value: formatDebtPercent(series.values[activePeriod]),
            color: DEBT_SERIES_COLORS[index]
          }));

  function seriesOpacity(seriesKey: string) {
    if (highlightedSeriesKey === null) return seriesKey === "france" ? 1 : 0.82;
    return highlightedSeriesKey === seriesKey ? 1 : 0.16;
  }

  function seriesStrokeWidth(seriesKey: string) {
    if (highlightedSeriesKey === seriesKey) return 3.2;
    return seriesKey === "france" ? 2.7 : 1.8;
  }

  function selectAt(locationX: number, locationY: number) {
    if (locationX < pad.left || locationX > width - pad.right || locationY < pad.top || locationY > chartHeight - pad.bottom) {
      setActivePeriod(null);
      return;
    }
    const annualThreshold = (xForIndex(DEBT_GDP_YEARS.length - 1) + q1PointX) / 2;
    const q2Threshold = (q1PointX + quarterPointX) / 2;
    if (locationX >= q2Threshold) {
      setActivePeriod("france-q2-2026");
      return;
    }
    if (locationX >= annualThreshold) {
      setActivePeriod("q1-2026");
      return;
    }
    const ratio = Math.min(1, Math.max(0, (locationX - pad.left) / annualPlotWidth));
    setActivePeriod(Math.round(ratio * (DEBT_GDP_YEARS.length - 1)));
  }

  const pointerProps = getPointerProps(selectAt, () => setActivePeriod(null));

  return (
    <ChartFrame
      nativeID="debt-gdp-chart"
      title="Dette publique rapportée au PIB"
      subtitle="Dette brute des administrations publiques — annuel 2000–2025 · 2026 : points trimestriels disponibles"
      hint={Platform.OS === "web" ? "Survolez les courbes" : "Touchez les courbes"}
      accessibilityLabel="Graphique de la dette brute des administrations publiques en pourcentage du PIB de 2000 à 2025 pour sept pays, avec un point distinct pour la France au deuxième trimestre 2026"
    >
      <View style={StyleSheet.flatten([styles.chartShell, { height: chartHeight }])} onLayout={(event) => setWidth(Math.max(240, Math.floor(event.nativeEvent.layout.width)))}>
        <Svg width="100%" height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
          {[0, 50, 100, 150, 200, 250].map((tick) => (
            <G key={tick}>
              <Line x1={pad.left} x2={width - pad.right} y1={yFor(tick)} y2={yFor(tick)} stroke="rgba(148,163,184,0.13)" strokeWidth={1} />
              <SvgText x={2} y={yFor(tick) + 4} fill="#718096" fontFamily={fontFamily} fontSize={10}>{tick}%</SvgText>
            </G>
          ))}
          {xTicks.map((index) => (
            <SvgText
              key={DEBT_GDP_YEARS[index]}
              x={xForIndex(index)}
              y={chartHeight - 10}
              textAnchor={index === 0 ? "start" : index === DEBT_GDP_YEARS.length - 1 ? "end" : "middle"}
              fill={palette.muted}
              fontFamily={fontFamily}
              fontSize={10}
            >
              {DEBT_GDP_YEARS[index]}
            </SvgText>
          ))}
          {DEBT_GDP_SERIES.map((series, seriesIndex) => {
            const path = series.values.reduce<string[]>((segments, value, index) => {
              if (value === null) return segments;
              const previousValue = index > 0 ? series.values[index - 1] : null;
              segments.push(`${index === 0 || previousValue === null ? "M" : "L"}${xForIndex(index)},${yFor(value)}`);
              return segments;
            }, []).join(" ");
            return (
              <Path
                key={series.key}
                d={path}
                fill="none"
                stroke={DEBT_SERIES_COLORS[seriesIndex]}
                strokeWidth={seriesStrokeWidth(series.key)}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={seriesOpacity(series.key)}
              />
            );
          })}
          {DEBT_GDP_Q1_2026.map((point) => {
            const seriesIndex = DEBT_GDP_SERIES.findIndex((series) => series.key === point.key);
            const annualValue = DEBT_GDP_SERIES[seriesIndex].values.at(-1);
            if (annualValue === null || annualValue === undefined) return null;
            return (
              <G key={`${point.key}-q1-2026`} opacity={seriesOpacity(point.key)}>
                <Line
                  x1={xForIndex(DEBT_GDP_YEARS.length - 1)}
                  x2={q1PointX}
                  y1={yFor(annualValue)}
                  y2={yFor(point.value)}
                  stroke={DEBT_SERIES_COLORS[seriesIndex]}
                  strokeWidth={highlightedSeriesKey === point.key ? 2.8 : 1.8}
                  strokeDasharray="4 4"
                />
                <Circle cx={q1PointX} cy={yFor(point.value)} r={4.1} fill={palette.surface} stroke={DEBT_SERIES_COLORS[seriesIndex]} strokeWidth={2.2} />
              </G>
            );
          })}
          <Line
            x1={xForIndex(DEBT_GDP_YEARS.length - 1)}
            x2={quarterPointX}
            y1={yFor(DEBT_GDP_SERIES[0].values[DEBT_GDP_YEARS.length - 1])}
            y2={yFor(FRANCE_DEBT_GDP_Q2_2026.value)}
            stroke={DEBT_SERIES_COLORS[0]}
            strokeWidth={highlightedSeriesKey === "france" ? 2.8 : 2.2}
            strokeDasharray="4 4"
            opacity={seriesOpacity("france")}
          />
          <Circle
            cx={quarterPointX}
            cy={yFor(FRANCE_DEBT_GDP_Q2_2026.value)}
            r={4.4}
            fill={palette.surface}
            stroke={DEBT_SERIES_COLORS[0]}
            strokeWidth={2.4}
            opacity={seriesOpacity("france")}
          />
          <SvgText x={q1PointX} y={chartHeight - 10} textAnchor="middle" fill={palette.muted} fontFamily={fontFamily} fontSize={9}>T1 2026</SvgText>
          <SvgText
            x={quarterPointX}
            y={chartHeight - 10}
            textAnchor="end"
            fill={palette.muted}
            fontFamily={fontFamily}
            fontSize={9}
          >
            {FRANCE_DEBT_GDP_Q2_2026.label}
          </SvgText>
          {activeX !== null ? <Line x1={activeX} x2={activeX} y1={pad.top} y2={chartHeight - pad.bottom} stroke="rgba(220,229,255,0.48)" strokeWidth={1} strokeDasharray="4 5" /> : null}
          {typeof activePeriod === "number" ? DEBT_GDP_SERIES.map((series, seriesIndex) => {
            const value = series.values[activePeriod];
            return value === null ? null : (
              <Circle key={`${series.key}-active`} cx={activeX ?? 0} cy={yFor(value)} r={3.2} fill={DEBT_SERIES_COLORS[seriesIndex]} stroke={palette.surface} strokeWidth={1.3} />
            );
          }) : null}
          {activePeriod === "france-q2-2026" ? (
            <Circle cx={quarterPointX} cy={yFor(FRANCE_DEBT_GDP_Q2_2026.value)} r={4.8} fill={DEBT_SERIES_COLORS[0]} stroke={palette.surface} strokeWidth={1.5} />
          ) : null}
          {activePeriod === "q1-2026" ? DEBT_GDP_Q1_2026.map((point) => {
            const seriesIndex = DEBT_GDP_SERIES.findIndex((series) => series.key === point.key);
            return <Circle key={`${point.key}-q1-active`} cx={q1PointX} cy={yFor(point.value)} r={4.5} fill={DEBT_SERIES_COLORS[seriesIndex]} stroke={palette.surface} strokeWidth={1.5} />;
          }) : null}
        </Svg>
        <View {...pointerProps} onTouchStart={(event) => selectFromTouch(event, selectAt)} onTouchMove={(event) => selectFromTouch(event, selectAt)} style={styles.pointerLayer} />
        {activePeriod !== null && activeX !== null ? (
          <ChartTooltip
            x={activeX}
            width={width}
            heading={activePeriod === "france-q2-2026" ? FRANCE_DEBT_GDP_Q2_2026.label : activePeriod === "q1-2026" ? "T1 2026" : String(DEBT_GDP_YEARS[activePeriod])}
            rows={tooltipRows}
          />
        ) : null}
      </View>
      <View style={styles.legend}>
        {DEBT_GDP_SERIES.map((series, index) => (
          <Pressable key={series.key} onHoverIn={() => setHighlightedSeriesKey(series.key)} onHoverOut={() => setHighlightedSeriesKey(null)} style={styles.legendItem}>
            <View style={StyleSheet.flatten([styles.legendSquare, { backgroundColor: DEBT_SERIES_COLORS[index] }])} />
            <Text style={styles.legendText}>{series.label}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.caption}>Sources : Eurostat, gov_10dd_edpt1 (France, Italie, Espagne, Portugal — Maastricht/EDP) ; ONS, YEQJ (Royaume-Uni — Maastricht ESA 2010) ; FRED/FMI, USAGGXWDGGDP (États-Unis — % du PIB de l’exercice, 2001–2025, 2025 projection) ; FMI, WEO avril 2026, GGXWDG_NGDP (Japon — dette consolidée à valeur faciale, 2025 estimation) ; Insee (France, T2 2026). Séries annuelles ; conventions légèrement différentes selon les zones.</Text>
    </ChartFrame>
  );
});

function ChartFrame({ nativeID, title, subtitle, hint, accessibilityLabel, children }: {
  nativeID: string;
  title: string;
  subtitle?: string;
  hint: string;
  accessibilityLabel: string;
  children: React.ReactNode;
}) {
  return (
    <View
      nativeID={nativeID}
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={styles.card}
    >
      <View style={styles.heading}>
        <View style={styles.titleBlock}>
          <Text style={styles.title}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        <Text style={styles.hint}>{hint}</Text>
      </View>
      {children}
    </View>
  );
}

function ChartTooltip({ x, width, top = 8, heading, rows }: { x: number; width: number; top?: number; heading: string; rows: ChartTooltipRow[] }) {
  const left = Math.min(
    Math.max(x < width / 2 ? x + 14 : x - TOOLTIP_ESTIMATED_WIDTH - 14, 8),
    Math.max(8, width - TOOLTIP_ESTIMATED_WIDTH - 8)
  );
  const webTooltipRole = Platform.OS === "web" ? ({ role: "tooltip" } as unknown as ViewProps) : {};
  return (
    <View nativeID="editorial-chart-tooltip" {...webTooltipRole} pointerEvents="none" style={StyleSheet.flatten([styles.tooltip, { left, top }])}>
      <Text numberOfLines={2} style={styles.tooltipDate}>{heading}</Text>
      <View style={styles.tooltipRule} />
      {rows.map((row) => (
        <View key={row.key} style={styles.tooltipRow}>
          {row.striped ? (
            <StripedSwatch color={row.color} compact />
          ) : (
            <View style={StyleSheet.flatten([styles.tooltipSwatch, row.dashed && styles.tooltipSwatchDashed, { borderColor: row.color, backgroundColor: row.dashed ? "transparent" : row.color }])} />
          )}
          <Text numberOfLines={2} style={styles.tooltipLabel}>{row.label}</Text>
          <Text style={styles.tooltipValue}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
}

function getPointerProps(selectAt: (x: number, y: number) => void, clear: () => void): ViewProps {
  if (Platform.OS !== "web") return {};
  const selectFromClient = (event: WebMouseEvent) => {
    const offsetX = event.nativeEvent?.offsetX;
    const offsetY = event.nativeEvent?.offsetY;
    if (typeof offsetX === "number" && typeof offsetY === "number") return selectAt(offsetX, offsetY);
    const bounds = event.currentTarget?.getBoundingClientRect?.();
    if (bounds && typeof event.clientX === "number" && typeof event.clientY === "number") selectAt(event.clientX - bounds.left, event.clientY - bounds.top);
  };
  return { onMouseMove: selectFromClient, onPointerMove: selectFromClient, onPointerDown: selectFromClient, onMouseLeave: clear } as unknown as ViewProps;
}

function selectFromTouch(event: GestureResponderEvent, selectAt: (x: number, y: number) => void) {
  if (Platform.OS === "web") return;
  const { locationX, locationY } = event.nativeEvent;
  if (Number.isFinite(locationX) && Number.isFinite(locationY)) selectAt(locationX, locationY);
}

function getFamilyColor(family: DebtInvestmentFamily) {
  return family === "fbcf" ? FBCF_COLOR : FNCF_COLOR;
}

function getAssetFamilyColor(family: DebtAssetFamily) {
  if (family === "constructions") return STAMIO_GLOBAL_UI_COLORS.petroleumBlue;
  if (family === "equipment") return STAMIO_CORE_COLORS.editorialAmber;
  if (family === "weapons") return LEGACY_THEME_COLORS.societe;
  return LEGACY_THEME_COLORS.sport;
}

function formatIndex(value: number) {
  return new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

function formatPercent(value: number) {
  return `${new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(value * 100)} %`;
}

function formatDebtPercent(value: number | null) {
  if (value === null) return "n.d.";
  return `${new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)} %`;
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    marginTop: 10,
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingTop: 14,
    paddingBottom: 12,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: radius.sm,
    backgroundColor: "rgba(8, 13, 19, 0.74)",
    gap: 10,
    overflow: "hidden"
  },
  heading: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", columnGap: 14, rowGap: 5 },
  titleBlock: { flexGrow: 1, flexShrink: 1, minWidth: 210, gap: 1 },
  title: { color: palette.ink, fontFamily: fontFamilySemibold, fontSize: 14, lineHeight: 20 },
  subtitle: { color: palette.muted, fontFamily, fontSize: 10, lineHeight: 15 },
  hint: { color: palette.muted, fontFamily: fontFamilyMedium, fontSize: 9, lineHeight: 14, paddingTop: 2 },
  chartShell: { position: "relative", width: "100%", overflow: "hidden" },
  pointerLayer: { ...StyleSheet.absoluteFillObject, backgroundColor: "transparent" },
  assetChartsGroup: { width: "100%", gap: 0 },
  decompositionLink: { width: "100%", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9, marginVertical: 2 },
  decompositionRule: { width: 34, height: 1, backgroundColor: palette.lineStrong },
  decompositionLabel: { color: palette.inkSecondary, fontFamily: fontFamilyMedium, fontSize: 10, lineHeight: 15, letterSpacing: 0.2 },
  legend: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: 15, rowGap: 7 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6, maxWidth: "100%" },
  legendSquare: { width: 8, height: 8, borderRadius: 2 },
  legendPeriod: { width: 18, height: 6, borderRadius: 2, backgroundColor: palette.ink },
  legendText: { color: palette.inkSecondary, fontFamily, fontSize: 10, lineHeight: 14, flexShrink: 1 },
  caption: { color: palette.muted, fontFamily, fontSize: 9, lineHeight: 14, textAlign: "center" },
  tooltip: {
    position: "absolute",
    top: 8,
    width: TOOLTIP_ESTIMATED_WIDTH,
    maxWidth: "78%",
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "rgba(11,16,23,0.97)",
    borderWidth: 1,
    borderColor: palette.lineStrong,
    gap: 5,
    shadowColor: "#000",
    shadowOpacity: 0.24,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 10 }
  },
  tooltipDate: { color: palette.ink, fontFamily: fontFamilySemibold, fontSize: 10, lineHeight: 14, textAlign: "center" },
  tooltipRule: { width: 34, height: 1, backgroundColor: palette.lineStrong, alignSelf: "center", marginBottom: 1 },
  tooltipRow: { width: "100%", flexDirection: "row", alignItems: "center", gap: 7 },
  tooltipSwatch: { width: 7, height: 7, borderRadius: 2, borderWidth: 1.5, flexShrink: 0 },
  tooltipSwatchDashed: { borderStyle: "dashed" },
  tooltipLabel: { color: palette.inkSecondary, fontSize: 9, lineHeight: 12, flex: 1 },
  tooltipValue: { color: palette.ink, fontFamily: fontFamilySemibold, fontSize: 10, fontVariant: ["tabular-nums"], flexShrink: 0 }
});
