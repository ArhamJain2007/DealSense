import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, Rect, Line, Text as SvgText } from 'react-native-svg';
import Colors from '@/constants/colors';
import { PricePoint } from '@/mocks/products';
import { Currency, convertPrice } from '@/constants/currencies';

interface PriceChartProps {
  priceHistory: PricePoint[];
  predictedPrices?: PricePoint[];
  movingAverage?: number[];
  height?: number;
  currency?: Currency;
}

const CHART_PADDING_LEFT = 55;
const CHART_PADDING_RIGHT = 16;
const CHART_PADDING_TOP = 16;
const CHART_PADDING_BOTTOM = 30;

const defaultCurrency: Currency = { code: 'USD', symbol: '$', name: 'US Dollar', flag: '🇺🇸', rate: 1 };

export default React.memo(function PriceChart({
  priceHistory,
  predictedPrices = [],
  movingAverage = [],
  height = 200,
  currency = defaultCurrency,
}: PriceChartProps) {
  const width = Dimensions.get('window').width - 48;

  const chartData = useMemo(() => {
    const allPrices = [
      ...priceHistory.map(p => convertPrice(p.price, currency)),
      ...predictedPrices.map(p => convertPrice(p.price, currency)),
    ];
    const minPrice = Math.min(...allPrices) * 0.97;
    const maxPrice = Math.max(...allPrices) * 1.03;
    const priceRange = maxPrice - minPrice;

    const chartWidth = width - CHART_PADDING_LEFT - CHART_PADDING_RIGHT;
    const chartHeight = height - CHART_PADDING_TOP - CHART_PADDING_BOTTOM;
    const totalPoints = priceHistory.length + predictedPrices.length;
    const stepX = chartWidth / Math.max(totalPoints - 1, 1);

    const toX = (i: number) => CHART_PADDING_LEFT + i * stepX;
    const toY = (price: number) =>
      CHART_PADDING_TOP + chartHeight - ((price - minPrice) / priceRange) * chartHeight;

    let historyPath = '';
    let areaPath = '';
    priceHistory.forEach((point, i) => {
      const x = toX(i);
      const y = toY(convertPrice(point.price, currency));
      if (i === 0) {
        historyPath = `M${x},${y}`;
        areaPath = `M${x},${CHART_PADDING_TOP + chartHeight} L${x},${y}`;
      } else {
        historyPath += ` L${x},${y}`;
        areaPath += ` L${x},${y}`;
      }
    });

    const lastHistoryX = toX(priceHistory.length - 1);
    areaPath += ` L${lastHistoryX},${CHART_PADDING_TOP + chartHeight} Z`;

    let predictedPath = '';
    if (predictedPrices.length > 0) {
      const lastHistory = priceHistory[priceHistory.length - 1];
      const startX = toX(priceHistory.length - 1);
      const startY = toY(convertPrice(lastHistory.price, currency));
      predictedPath = `M${startX},${startY}`;
      predictedPrices.forEach((point, i) => {
        const x = toX(priceHistory.length + i);
        const y = toY(convertPrice(point.price, currency));
        predictedPath += ` L${x},${y}`;
      });
    }

    let maPath = '';
    if (movingAverage.length > 0) {
      movingAverage.forEach((price, i) => {
        const x = toX(i);
        const y = toY(convertPrice(price, currency));
        if (i === 0) {
          maPath = `M${x},${y}`;
        } else {
          maPath += ` L${x},${y}`;
        }
      });
    }

    const lastPoint = priceHistory[priceHistory.length - 1];
    const lastX = toX(priceHistory.length - 1);
    const lastY = toY(convertPrice(lastPoint.price, currency));

    const gridLines: number[] = [];
    const numLines = 4;
    for (let i = 0; i <= numLines; i++) {
      gridLines.push(minPrice + (priceRange / numLines) * i);
    }

    const formatGridLabel = (price: number) => {
      if (currency.rate >= 100) {
        return `${currency.symbol}${Math.round(price).toLocaleString()}`;
      }
      return `${currency.symbol}${price.toFixed(0)}`;
    };

    return {
      historyPath,
      areaPath,
      predictedPath,
      maPath,
      lastX,
      lastY,
      lastPrice: convertPrice(lastPoint.price, currency),
      gridLines,
      toY,
      chartHeight,
      minPrice,
      maxPrice,
      formatGridLabel,
      dividerX: priceHistory.length > 0 && predictedPrices.length > 0 ? toX(priceHistory.length - 1) : 0,
    };
  }, [priceHistory, predictedPrices, movingAverage, width, height, currency]);

  return (
    <View style={styles.container}>
      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
          <Text style={styles.legendText}>Price</Text>
        </View>
        {movingAverage.length > 0 && (
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.warning }]} />
            <Text style={styles.legendText}>5-day MA</Text>
          </View>
        )}
        {predictedPrices.length > 0 && (
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: Colors.accent }]} />
            <Text style={styles.legendText}>Predicted</Text>
          </View>
        )}
      </View>

      <Svg width={width} height={height}>
        <Defs>
          <LinearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={Colors.primary} stopOpacity="0.3" />
            <Stop offset="1" stopColor={Colors.primary} stopOpacity="0.02" />
          </LinearGradient>
        </Defs>

        {chartData.gridLines.map((price, i) => {
          const y = chartData.toY(price);
          return (
            <React.Fragment key={`grid-${i}`}>
              <Line
                x1={CHART_PADDING_LEFT}
                y1={y}
                x2={width - CHART_PADDING_RIGHT}
                y2={y}
                stroke={Colors.border}
                strokeWidth={0.5}
                strokeDasharray="4,4"
              />
              <SvgText
                x={CHART_PADDING_LEFT - 6}
                y={y + 4}
                fill={Colors.textMuted}
                fontSize={9}
                textAnchor="end"
              >
                {chartData.formatGridLabel(price)}
              </SvgText>
            </React.Fragment>
          );
        })}

        {chartData.dividerX > 0 && (
          <Line
            x1={chartData.dividerX}
            y1={CHART_PADDING_TOP}
            x2={chartData.dividerX}
            y2={CHART_PADDING_TOP + chartData.chartHeight}
            stroke={Colors.textMuted}
            strokeWidth={0.5}
            strokeDasharray="3,3"
          />
        )}

        <Path d={chartData.areaPath} fill="url(#areaGradient)" />

        <Path
          d={chartData.historyPath}
          stroke={Colors.primary}
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {chartData.maPath !== '' && (
          <Path
            d={chartData.maPath}
            stroke={Colors.warning}
            strokeWidth={1.5}
            fill="none"
            strokeDasharray="4,3"
            strokeLinecap="round"
          />
        )}

        {chartData.predictedPath !== '' && (
          <Path
            d={chartData.predictedPath}
            stroke={Colors.accent}
            strokeWidth={2}
            fill="none"
            strokeDasharray="6,4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        <Circle
          cx={chartData.lastX}
          cy={chartData.lastY}
          r={4}
          fill={Colors.primary}
          stroke={Colors.white}
          strokeWidth={2}
        />
      </Svg>

      <View style={styles.xLabels}>
        <Text style={styles.xLabel}>30d ago</Text>
        <Text style={styles.xLabel}>Today</Text>
        {predictedPrices.length > 0 && <Text style={styles.xLabel}>+7d</Text>}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  legendRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  xLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: CHART_PADDING_LEFT,
    marginTop: 4,
  },
  xLabel: {
    fontSize: 10,
    color: Colors.textMuted,
  },
});
