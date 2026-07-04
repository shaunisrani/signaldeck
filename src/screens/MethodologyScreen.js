import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import data from '../data/backtest.json';
import { theme } from '../theme';

const SECTIONS = [
  {
    title: 'Data pipeline',
    body: 'Two years of intraday history per ticker via the Polygon.io API with full pagination and disk-based caching, resampled to 15-minute bars with pandas. Earnings dates from yfinance. Rows with missing SPY reference data are dropped rather than zero-filled to avoid corrupting relative-strength features.',
  },
  {
    title: 'Model',
    body: 'XGBoost ensembles over engineered features (relative strength vs SPY, sector signals, lagged returns). Evaluated with 5-fold walk-forward cross-validation so the model never sees future data.',
  },
  {
    title: 'Evaluation',
    body: 'Excess return vs SPY per fold is the headline metric, with realistic per-ticker transaction costs applied in the backtest. A bull window inflates buy-and-hold, so a sideways/bear window (late 2021 to early 2023) is the next test.',
  },
  {
    title: 'Honest findings',
    body: 'Sign accuracy sits near coin-flip, and a bare 4-feature model outperformed the full ensemble — added complexity degraded results. This app exists to keep those diagnostics visible rather than buried in a terminal.',
  },
];

export default function MethodologyScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Methodology</Text>
      <Text style={styles.sub}>Generated {data.meta.generated.slice(0, 10)}</Text>
      {SECTIONS.map((s) => (
        <React.Fragment key={s.title}>
          <Text style={styles.h2}>{s.title}</Text>
          <Text style={styles.body}>{s.body}</Text>
        </React.Fragment>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.lg, paddingBottom: 48 },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: theme.colors.textDim, fontSize: 12, marginTop: 4 },
  h2: { color: theme.colors.accent, fontSize: 14, fontWeight: '700', marginTop: theme.spacing.lg },
  body: { color: theme.colors.text, fontSize: 14, lineHeight: 21, marginTop: 6 },
});
