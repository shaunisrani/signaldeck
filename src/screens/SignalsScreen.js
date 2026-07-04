import React, { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import SignalRow from '../components/SignalRow';
import data from '../data/backtest.json';
import { theme } from '../theme';

const FILTERS = ['all', 'taken', 'blocked'];

export default function SignalsScreen() {
  const [filter, setFilter] = useState('all');

  const signals = data.signals.filter((s) =>
    filter === 'all' ? true : filter === 'taken' ? s.taken : !s.taken
  );

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Signal feed</Text>
      <Text style={styles.sub}>
        Model predictions and whether the trade filters let them through.
      </Text>

      <View style={styles.tabs}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.tab, filter === f && styles.tabActive]}
          >
            <Text style={[styles.tabText, filter === f && styles.tabTextActive]}>
              {f}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={signals}
        keyExtractor={(s) => s.ticker + s.time}
        renderItem={({ item }) => <SignalRow signal={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No signals match this filter.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg, padding: theme.spacing.lg },
  h1: { color: theme.colors.text, fontSize: 22, fontWeight: '700' },
  sub: { color: theme.colors.textDim, fontSize: 12, marginTop: 4, marginBottom: theme.spacing.md },
  tabs: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tabActive: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  tabText: { color: theme.colors.textDim, fontSize: 13 },
  tabTextActive: { color: theme.colors.bg, fontWeight: '700' },
  empty: { color: theme.colors.textDim, marginTop: theme.spacing.lg },
});
