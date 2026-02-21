import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation, useQuery } from '@tanstack/react-query';
import createContextHook from '@nkzw/create-context-hook';
import { AnalysisResult } from '@/utils/analysis';
import { Currency, currencies, getCurrencyByCode } from '@/constants/currencies';

export interface BudgetAlert {
  id: string;
  productId: string;
  productName: string;
  targetPrice: number;
  currentPrice: number;
  createdAt: string;
  triggered: boolean;
}

const HISTORY_KEY = 'dealsense_history';
const ALERTS_KEY = 'dealsense_alerts';
const CURRENCY_KEY = 'dealsense_currency';

export const [AppProvider, useApp] = createContextHook(() => {
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>([]);
  const [budgetAlerts, setBudgetAlerts] = useState<BudgetAlert[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisResult | null>(null);
  const [currency, setCurrencyState] = useState<Currency>(currencies[0]);

  const historyQuery = useQuery({
    queryKey: ['analysisHistory'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) as AnalysisResult[] : [];
    },
  });

  const alertsQuery = useQuery({
    queryKey: ['budgetAlerts'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(ALERTS_KEY);
      return stored ? JSON.parse(stored) as BudgetAlert[] : [];
    },
  });

  const currencyQuery = useQuery({
    queryKey: ['currency'],
    queryFn: async () => {
      const stored = await AsyncStorage.getItem(CURRENCY_KEY);
      return stored ? stored : 'USD';
    },
  });

  useEffect(() => {
    if (historyQuery.data) {
      setAnalysisHistory(historyQuery.data);
    }
  }, [historyQuery.data]);

  useEffect(() => {
    if (alertsQuery.data) {
      setBudgetAlerts(alertsQuery.data);
    }
  }, [alertsQuery.data]);

  useEffect(() => {
    if (currencyQuery.data) {
      setCurrencyState(getCurrencyByCode(currencyQuery.data));
    }
  }, [currencyQuery.data]);

  const saveHistoryMutation = useMutation({
    mutationFn: async (history: AnalysisResult[]) => {
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history));
      return history;
    },
  });

  const saveAlertsMutation = useMutation({
    mutationFn: async (alerts: BudgetAlert[]) => {
      await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
      return alerts;
    },
  });

  const saveCurrencyMutation = useMutation({
    mutationFn: async (code: string) => {
      await AsyncStorage.setItem(CURRENCY_KEY, code);
      return code;
    },
  });

  const setCurrency = useCallback((cur: Currency) => {
    setCurrencyState(cur);
    saveCurrencyMutation.mutate(cur.code);
  }, []);

  const addAnalysis = useCallback((analysis: AnalysisResult) => {
    setCurrentAnalysis(analysis);
    const updated = [analysis, ...analysisHistory.filter(a => a.product.id !== analysis.product.id)].slice(0, 50);
    setAnalysisHistory(updated);
    saveHistoryMutation.mutate(updated);
  }, [analysisHistory]);

  const addBudgetAlert = useCallback((alert: BudgetAlert) => {
    const updated = [alert, ...budgetAlerts];
    setBudgetAlerts(updated);
    saveAlertsMutation.mutate(updated);
  }, [budgetAlerts]);

  const removeBudgetAlert = useCallback((id: string) => {
    const updated = budgetAlerts.filter(a => a.id !== id);
    setBudgetAlerts(updated);
    saveAlertsMutation.mutate(updated);
  }, [budgetAlerts]);

  const clearHistory = useCallback(() => {
    setAnalysisHistory([]);
    saveHistoryMutation.mutate([]);
  }, []);

  return {
    analysisHistory,
    budgetAlerts,
    currentAnalysis,
    setCurrentAnalysis,
    addAnalysis,
    addBudgetAlert,
    removeBudgetAlert,
    clearHistory,
    currency,
    setCurrency,
    isLoading: historyQuery.isLoading || alertsQuery.isLoading,
  };
});
