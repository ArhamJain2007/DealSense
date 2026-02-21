import BuyScoreGauge from '@/components/BuyScoreGauge';
import * as PriceChartMod from '@/components/PriceChart';
import Colors from '@/constants/colors';
import { Currency, formatPrice } from '@/constants/currencies';
import { useApp } from '@/context/AppContext';
import { AnalysisResult } from '@/utils/analysis';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface AnalysisCardProps {
  analysis: AnalysisResult;
  onPress?: () => void;
}

export default function AnalysisCard({ analysis, onPress }: AnalysisCardProps) {
  const { currency } = useApp();

  const current = formatPrice(analysis.currentPrice, currency as Currency);
  const predicted = formatPrice(analysis.predictedPrice, currency as Currency);

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {analysis.product.name}
        </Text>
        <Text style={styles.retailer}>{analysis.product.retailer}</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.left}>
          <BuyScoreGauge score={analysis.buyScore} size={110} />
          <View style={styles.metrics}>
            <Text style={styles.metricLabel}>Current</Text>
            <Text style={styles.metricValue}>{current}</Text>
            <Text style={[styles.metricLabel, { marginTop: 6 }]}>Predicted</Text>
            <Text style={styles.metricValue}>{predicted}</Text>
          </View>
        </View>

        <View style={styles.right}>
          <PriceChartMod.default
            priceHistory={analysis.product.priceHistory}
            predictedPrices={analysis.predictedPrices}
            movingAverage={analysis.movingAverage}
            height={140}
            currency={currency as Currency}
          />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {analysis.isFakeDiscount ? 'Fake discount detected' : analysis.recommendation}
        </Text>
        <Text style={styles.footerSub}>
          Confidence {analysis.confidenceScore}% • Trend {analysis.trendDirection}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    marginBottom: 12,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '700' as const,
    color: Colors.textPrimary,
  },
  retailer: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  left: {
    width: 130,
    alignItems: 'center',
  },
  metrics: {
    marginTop: 8,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  metricValue: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textPrimary,
  },
  right: {
    flex: 1,
    justifyContent: 'center',
  },
  footer: {
    marginTop: 10,
  },
  footerText: {
    fontSize: 13,
    color: Colors.textPrimary,
    fontWeight: '600' as const,
  },
  footerSub: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
