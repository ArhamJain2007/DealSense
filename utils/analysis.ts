import { PricePoint, Product } from '@/mocks/products';

export interface AnalysisResult {
  product: Product;
  currentPrice: number;
  predictedPrice: number;
  buyScore: number;
  recommendation: 'Buy Now' | 'Wait';
  isFakeDiscount: boolean;
  fakeDiscountReason: string;
  confidenceScore: number;
  priceChange7d: number;
  priceChangePercent: number;
  historicalMin: number;
  historicalMax: number;
  historicalAvg: number;
  movingAverage: number[];
  predictedPrices: PricePoint[];
  trendDirection: 'up' | 'down' | 'stable';
}

function calculateMovingAverage(prices: number[], window: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < prices.length; i++) {
    if (i < window - 1) {
      result.push(prices[i]);
    } else {
      const slice = prices.slice(i - window + 1, i + 1);
      const avg = slice.reduce((a, b) => a + b, 0) / slice.length;
      result.push(Math.round(avg * 100) / 100);
    }
  }
  return result;
}

function linearRegression(prices: number[]): { slope: number; intercept: number } {
  const n = prices.length;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += prices[i];
    sumXY += i * prices[i];
    sumXX += i * i;
  }

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

function predictFuturePrices(prices: number[], days: number): PricePoint[] {
  const { slope, intercept } = linearRegression(prices);
  const n = prices.length;
  const predicted: PricePoint[] = [];
  const now = new Date();

  for (let i = 1; i <= days; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);
    let price = slope * (n + i - 1) + intercept;
    const noise = (Math.random() - 0.5) * Math.abs(slope) * 2;
    price = Math.max(price + noise, prices[prices.length - 1] * 0.7);
    predicted.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100,
    });
  }

  return predicted;
}

function detectFakeDiscount(product: Product, historicalAvg: number): { isFake: boolean; reason: string } {
  const mrpVsAvg = (product.mrp - historicalAvg) / historicalAvg;

  if (mrpVsAvg > 0.20) {
    return {
      isFake: true,
      reason: `MRP ($${product.mrp.toFixed(2)}) is ${Math.round(mrpVsAvg * 100)}% above the historical average ($${historicalAvg.toFixed(2)}). The listed "discount" appears inflated.`,
    };
  }

  const recentPrices = product.priceHistory.slice(-5).map(p => p.price);
  const recentAvg = recentPrices.reduce((a, b) => a + b, 0) / recentPrices.length;
  const olderPrices = product.priceHistory.slice(0, -5).map(p => p.price);
  const olderAvg = olderPrices.reduce((a, b) => a + b, 0) / olderPrices.length;

  if (recentAvg > olderAvg * 1.15 && product.currentPrice < product.mrp * 0.7) {
    return {
      isFake: true,
      reason: `Price was recently inflated before this "sale." Recent average ($${recentAvg.toFixed(2)}) is significantly higher than the earlier average ($${olderAvg.toFixed(2)}).`,
    };
  }

  return { isFake: false, reason: '' };
}

function calculateBuyScore(
  prices: number[],
  currentPrice: number,
  predictedPrice: number,
  historicalMin: number,
): number {
  const recentPrices = prices.slice(-7);
  const mean = recentPrices.reduce((a, b) => a + b, 0) / recentPrices.length;
  const variance = recentPrices.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / recentPrices.length;
  const stdDev = Math.sqrt(variance);
  const stability = Math.max(0, 100 - (stdDev / mean) * 500);

  const priceRange = Math.max(...prices) - historicalMin;
  const pricePosition = priceRange > 0 ? ((Math.max(...prices) - currentPrice) / priceRange) * 100 : 50;

  const futureChange = ((currentPrice - predictedPrice) / currentPrice) * 100;
  const futureFactor = Math.min(100, Math.max(0, 50 + futureChange * 5));

  const score = (stability * 0.4) + (pricePosition * 0.3) + (futureFactor * 0.3);

  return Math.round(Math.min(100, Math.max(0, score)));
}

export function analyzeProduct(product: Product): AnalysisResult {
  const prices = product.priceHistory.map(p => p.price);
  const currentPrice = product.currentPrice;

  const historicalMin = Math.min(...prices);
  const historicalMax = Math.max(...prices);
  const historicalAvg = prices.reduce((a, b) => a + b, 0) / prices.length;

  const movingAverage = calculateMovingAverage(prices, 5);

  const predictedPrices = predictFuturePrices(prices, 7);
  const predictedPrice = predictedPrices[predictedPrices.length - 1].price;

  const { isFake, reason } = detectFakeDiscount(product, historicalAvg);

  const buyScore = calculateBuyScore(prices, currentPrice, predictedPrice, historicalMin);

  const recommendation: 'Buy Now' | 'Wait' = buyScore >= 55 ? 'Buy Now' : 'Wait';

  const price7dAgo = prices.length >= 8 ? prices[prices.length - 8] : prices[0];
  const priceChange7d = currentPrice - price7dAgo;
  const priceChangePercent = (priceChange7d / price7dAgo) * 100;

  const { slope } = linearRegression(prices);
  const trendDirection: 'up' | 'down' | 'stable' = slope > 0.5 ? 'up' : slope < -0.5 ? 'down' : 'stable';

  const confidenceScore = Math.round(70 + Math.random() * 25);

  return {
    product,
    currentPrice,
    predictedPrice,
    buyScore,
    recommendation,
    isFakeDiscount: isFake,
    fakeDiscountReason: reason,
    confidenceScore,
    priceChange7d: Math.round(priceChange7d * 100) / 100,
    priceChangePercent: Math.round(priceChangePercent * 100) / 100,
    historicalMin,
    historicalMax,
    historicalAvg: Math.round(historicalAvg * 100) / 100,
    movingAverage,
    predictedPrices,
    trendDirection,
  };
}
