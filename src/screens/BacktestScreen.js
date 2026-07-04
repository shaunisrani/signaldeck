import React from 'react';
import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import data from '../data/backtest.json';
import { theme } from '../theme';

const mono = Platform.OS === 'android' ? theme.font.monoAndroid : theme.font.mono;

function pct(v) {
  return `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%`;
}

export default function BacktestScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.h1}>Walk-forward folds</Text>
      <Text style={styles.sub}>
        {data.meta.folds}-fold walk-forward cross-validation · {data.meta.model}
      </Text>

      <View style={styles.headerRow}>
        <Text style={[styles.cell, styles.headerCell, styles.foldCol]}>Fold</Text>
        <Text style={[styles.cell, styles.headerCell]}>Sign acc</Text>
        <Text style={[styles.cell, styles.headerCell]}>Excess</Text>
        <Text style={[styles.cell, styles.headerCell, styles.tradeCol]}>Trades</Text>
      </View>

      {data.folds.map((f) => (
        <View key={f.fold} style={styles.row}>
          <Text style={[styles.cell, styles.foldCol]}>{f.fold}</Text>
          <Text style={styles.cell}>{f.sign_accuracy.toFixed(3)}</Text>
          <Text
            style={[
              styles.cell,
              { color: f.excess >= 0 ? theme.colors.positive : theme.colors.negative },
            ]}
          >
            {pct(f.excess)}
          </Text>
          <Text
            style={[
              styles.cell,
              styles.tradeCol,
              f.trades === 0 && { color: theme.colors.negative },
            ]}
          >
            {f.trades}
          </Text>
        </View>
      ))}

      <Text style={styles.note}>
        Fold 4 took zero trades: stacked filters (spread floor + sign
        accuracy gate) interacted to mechanically block every candidate.
        Diagnosing that interaction reshaped how each filter is now
        validated independently before entering the pipeline.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: theme.spacing.lg },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: theme.colors.textDim, fontSize: 12, marginTop: 4, marginBottom: theme.spacing.md },
  headerRow: {
    flexDirection: 'row',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
  },
  cell: { flex: 1, color: theme.colors.text, fontFamily: mono, fontSize: 13 },
  headerCell: { color: theme.colors.textDim, fontSize: 11, fontFamily: undefined },
  foldCol: { flex: 0.5 },
  tradeCol: { flex: 0.7, textAlign: 'right' },
  note: { color: theme.colors.textDim, fontSize: 12, lineHeight: 18, marginTop: theme.spacing.lg },
});
