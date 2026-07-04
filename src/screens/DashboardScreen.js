import React from 'react';
import { View, Text, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import LineChart from '../components/LineChart';
import StatCard from '../components/StatCard';
import data from '../data/backtest.json';
import { theme } from '../theme';

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const s = data.summary;
  const excessPct = (s.excess_return_vs_spy * 100).toFixed(1);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Equity curve</Text>
      <Text style={styles.sub}>
        {data.meta.window} · {data.meta.bars} bars · vs {data.meta.benchmark}
      </Text>

      <View style={styles.chartCard}>
        <LineChart
          width={Math.min(width - 48, 360)}
          labels={data.equity_curve.labels}
          series={[
            { name: 'Strategy', data: data.equity_curve.strategy, color: theme.colors.accent },
            { name: 'SPY', data: data.equity_curve.spy, color: theme.colors.spy },
          ]}
        />
      </View>

      <View style={styles.grid}>
        <StatCard
          label="Excess return vs SPY"
          value={`${excessPct}%`}
          tone={s.excess_return_vs_spy >= 0 ? 'positive' : 'negative'}
        />
        <StatCard label="Sign accuracy" value={s.sign_accuracy.toFixed(3)} />
      </View>
      <View style={styles.grid}>
        <StatCard label="Trades taken" value={String(s.trades_taken)} />
        <StatCard
          label="Blocked by filters"
          value={String(s.trades_blocked_by_filters)}
          tone="negative"
        />
      </View>

      <Text style={styles.note}>
        Excess return is the headline metric: a bull window inflates raw
        returns, so the strategy is judged only on what it adds over holding
        SPY.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.lg },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: theme.colors.textDim, fontSize: 12, marginTop: 4, marginBottom: theme.spacing.md },
  chartCard: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  grid: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.sm },
  note: { color: theme.colors.textDim, fontSize: 12, lineHeight: 18, marginTop: theme.spacing.md },
});
