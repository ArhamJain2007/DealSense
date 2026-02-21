import Colors from '@/constants/colors';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

interface BuyScoreGaugeProps {
  score: number;
  size?: number;
}

export default React.memo(function BuyScoreGauge({ score, size = 140 }: BuyScoreGaugeProps) {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: score,
      friction: 8,
      tension: 40,
      useNativeDriver: false,
    }).start();
  }, [score]);

  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const halfCircumference = circumference * 0.75;
  const strokeDashoffset = halfCircumference - (halfCircumference * score) / 100;

  const getScoreColor = () => {
    if (score >= 70) return Colors.green;
    if (score >= 40) return Colors.warning;
    return Colors.red;
  };

  const getScoreLabel = () => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  const color = getScoreColor();

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={color} stopOpacity="1" />
            <Stop offset="1" stopColor={color} stopOpacity="0.6" />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={Colors.border}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${halfCircumference},${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="round"
          transform={`rotate(135, ${size / 2}, ${size / 2})`}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gaugeGradient)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${halfCircumference},${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(135, ${size / 2}, ${size / 2})`}
        />
      </Svg>
      <View style={styles.scoreContainer}>
        <Text style={[styles.scoreText, { color }]}>{score}</Text>
        <Text style={styles.scoreLabel}>{getScoreLabel()}</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreContainer: {
    position: 'absolute' as const,
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    left: 0,
    right: 0,
    bottom: 12,
  },
  scoreText: {
    fontSize: 36,
    fontWeight: '800' as const,
  },
  scoreLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: -2,
  },
});
