import { memo, useState } from "react";
import { Platform, StyleSheet, Text, View, type GestureResponderEvent, type ViewProps } from "react-native";
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText, TSpan } from "react-native-svg";
import { fontFamily, fontFamilyMedium, fontFamilySemibold, palette, radius, STAMIO_CORE_COLORS, STAMIO_GLOBAL_UI_COLORS } from "@/lib/design";
import {
  DEBT_ASSET_CATEGORIES,
  DEBT_ASSET_CATEGORY_LINES,
  DEBT_ASSET_STOCK_SERIES,
  DEBT_INVESTMENT_SERIES,
  DEBT_INVESTMENT_YEARS,
  type DebtInvestmentFamily
} from "@/lib/debtPublicEditorial";

type WebMouseEvent = {
  nativeEvent?: { offsetX?: number; offsetY?: number };
  clientX?: number;
  clientY?: number;
  currentTarget?: { getBoundingClientRect?: () => { left: number; top: number } };
};

type ChartTooltipRow = { key: string; label: string; value: string; color: string; dashed?: boolean };

const FBCF_COLOR = STAMIO_GLOBAL_UI_COLORS.petroleumBlue;
const FNCF_COLOR = STAMIO_CORE_COLORS.editorialAmber;
const TOOLTIP_ESTIMATED_WIDTH = 230;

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
      title="Évolution de l’investissement brut et net (prix courants vs volumes)"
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
      <Text style={styles.caption}>Indice base 100 en 1996. Les séries en volume sont des estimations par actif.</Text>
    </ChartFrame>
  );
});

export const DebtAssetStocksBarChart = memo(function DebtAssetStocksBarChart({ compact }: { compact: boolean }) {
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
    color: getBarColor(seriesIndex)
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
      nativeID="debt-assets-chart"
      title="Évolution des stocks en volume par catégorie d’actifs"
      hint={Platform.OS === "web" ? "Survolez les barres" : "Touchez les barres"}
      accessibilityLabel="Histogramme comparant l’évolution des stocks d’actifs publics de 1996 à 2013 et de 2013 à 2025"
    >
      <View style={StyleSheet.flatten([styles.chartShell, { height: chartHeight }])} onLayout={(event) => setWidth(Math.max(240, Math.floor(event.nativeEvent.layout.width)))}>
        <Svg width="100%" height={chartHeight} viewBox={`0 0 ${width} ${chartHeight}`}>
          {[-10, 0, 10, 20, 30, 40].map((tick) => (
            <G key={tick}>
              <Line x1={pad.left} x2={width - pad.right} y1={yFor(tick)} y2={yFor(tick)} stroke={tick === 0 ? "rgba(220,229,255,0.36)" : "rgba(148,163,184,0.13)"} strokeWidth={tick === 0 ? 1.2 : 1} />
              <SvgText x={3} y={yFor(tick) + 4} fill="#718096" fontFamily={fontFamily} fontSize={10}>{tick}%</SvgText>
            </G>
          ))}
          {DEBT_ASSET_CATEGORIES.map((category, categoryIndex) => (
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
                    fill={getBarColor(seriesIndex)}
                    opacity={activeIndex === null || activeIndex === categoryIndex ? 0.92 : 0.42}
                  />
                );
              })}
              <SvgText x={xForGroup(categoryIndex)} y={chartHeight - pad.bottom + 22} textAnchor="middle" fill={palette.muted} fontFamily={fontFamily} fontSize={compact ? 9 : 10}>
                {DEBT_ASSET_CATEGORY_LINES[categoryIndex].map((line, lineIndex) => (
                  <TSpan key={line} x={xForGroup(categoryIndex)} dy={lineIndex === 0 ? 0 : 13}>{line}</TSpan>
                ))}
              </SvgText>
            </G>
          ))}
          {activeX !== null ? <Line x1={activeX} x2={activeX} y1={pad.top} y2={chartHeight - pad.bottom} stroke="rgba(220,229,255,0.4)" strokeWidth={1} strokeDasharray="4 5" /> : null}
        </Svg>
        <View {...pointerProps} onTouchStart={(event) => selectFromTouch(event, selectAt)} onTouchMove={(event) => selectFromTouch(event, selectAt)} style={styles.pointerLayer} />
        {activeIndex !== null && activeX !== null ? (
          <ChartTooltip x={activeX} width={width} heading={DEBT_ASSET_CATEGORIES[activeIndex]} rows={tooltipRows} />
        ) : null}
      </View>
      <View style={styles.legend}>
        {DEBT_ASSET_STOCK_SERIES.map((series, index) => (
          <View key={series.key} style={styles.legendItem}>
            <View style={StyleSheet.flatten([styles.legendSquare, { backgroundColor: getBarColor(index) }])} />
            <Text style={styles.legendText}>{series.label}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.caption}>Variation du stock net en volume estimé. Une valeur négative traduit un recul sur la période.</Text>
    </ChartFrame>
  );
});

function ChartFrame({ nativeID, title, hint, accessibilityLabel, children }: {
  nativeID: string;
  title: string;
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
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.hint}>{hint}</Text>
      </View>
      {children}
    </View>
  );
}

function ChartTooltip({ x, width, heading, rows }: { x: number; width: number; heading: string; rows: ChartTooltipRow[] }) {
  const left = Math.min(
    Math.max(x < width / 2 ? x + 14 : x - TOOLTIP_ESTIMATED_WIDTH - 14, 8),
    Math.max(8, width - TOOLTIP_ESTIMATED_WIDTH - 8)
  );
  const webTooltipRole = Platform.OS === "web" ? ({ role: "tooltip" } as unknown as ViewProps) : {};
  return (
    <View nativeID="editorial-chart-tooltip" {...webTooltipRole} pointerEvents="none" style={StyleSheet.flatten([styles.tooltip, { left }])}>
      <Text numberOfLines={2} style={styles.tooltipDate}>{heading}</Text>
      <View style={styles.tooltipRule} />
      {rows.map((row) => (
        <View key={row.key} style={styles.tooltipRow}>
          <View style={StyleSheet.flatten([styles.tooltipSwatch, row.dashed && styles.tooltipSwatchDashed, { borderColor: row.color, backgroundColor: row.dashed ? "transparent" : row.color }])} />
          <Text numberOfLines={2} style={styles.tooltipLabel}>{row.label}</Text>
          <Text style={styles.tooltipValue}>{row.value}</Text>
        </View>
      ))}
    </View>
  );
}

function getPointerProps(selectAt: (x: number, y: number) => void, clear: () => void): ViewProps {
  if (Platform.OS !== "web") return {};
  const handleMouseMove = (event: WebMouseEvent) => {
    const offsetX = event.nativeEvent?.offsetX;
    const offsetY = event.nativeEvent?.offsetY;
    if (typeof offsetX === "number" && typeof offsetY === "number") return selectAt(offsetX, offsetY);
    const bounds = event.currentTarget?.getBoundingClientRect?.();
    if (bounds && typeof event.clientX === "number" && typeof event.clientY === "number") selectAt(event.clientX - bounds.left, event.clientY - bounds.top);
  };
  return { onMouseMove: handleMouseMove, onMouseLeave: clear } as unknown as ViewProps;
}

function selectFromTouch(event: GestureResponderEvent, selectAt: (x: number, y: number) => void) {
  selectAt(event.nativeEvent.locationX, event.nativeEvent.locationY);
}

function getFamilyColor(family: DebtInvestmentFamily) {
  return family === "fbcf" ? FBCF_COLOR : FNCF_COLOR;
}

function getBarColor(index: number) {
  return index === 0 ? FBCF_COLOR : FNCF_COLOR;
}

function formatIndex(value: number) {
  return new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value);
}

function formatPercent(value: number) {
  return `${new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" }).format(value * 100)} %`;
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
  title: { color: palette.ink, fontFamily: fontFamilySemibold, fontSize: 14, lineHeight: 20, flexGrow: 1, flexShrink: 1, minWidth: 210 },
  hint: { color: palette.muted, fontFamily: fontFamilyMedium, fontSize: 9, lineHeight: 14, paddingTop: 2 },
  chartShell: { position: "relative", width: "100%", overflow: "hidden" },
  pointerLayer: { ...StyleSheet.absoluteFillObject, backgroundColor: "transparent" },
  legend: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: 15, rowGap: 7 },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6, maxWidth: "100%" },
  legendSquare: { width: 8, height: 8, borderRadius: 2 },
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
