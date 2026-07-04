import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { theme } from '../theme';

const mono = Platform.OS === 'android' ? theme.font.monoAndroid : theme.font.mono;

export default function SignalRow({ signal }) {
  const dirColor =
    signal.direction === 'long' ? theme.colors.positive : theme.colors.negative;
  const pct = (signal.predicted_move * 100).toFixed(2);

  return (
    <View style={[styles.row, !signal.taken && styles.blocked]}>
      <View style={styles.left}>
        <Text style={styles.ticker}>{signal.ticker}</Text>
        <Text style={[styles.direction, { color: dirColor }]}>
          {signal.direction.toUpperCase()}
        </Text>
      </View>
      <View style={styles.mid}>
        <Text style={styles.move}>
          {signal.predicted_move >= 0 ? '+' : ''}
          {pct}%
        </Text>
        <Text style={styles.conf}>conf {signal.confidence.toFixed(2)}</Text>
      </View>
      <View style={styles.right}>
        {signal.taken ? (
          <Text style={styles.taken}>TAKEN</Text>
        ) : (
          <Text style={styles.blockedText}>{signal.blocked_by}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  blocked: { opacity: 0.55 },
  left: { width: 84 },
  ticker: { color: theme.colors.text, fontFamily: mono, fontSize: 15, fontWeight: '700' },
  direction: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  mid: { flex: 1 },
  move: { color: theme.colors.text, fontFamily: mono, fontSize: 14 },
  conf: { color: theme.colors.textDim, fontSize: 11, marginTop: 2 },
  right: { alignItems: 'flex-end', maxWidth: 120 },
  taken: { color: theme.colors.accent, fontFamily: mono, fontSize: 11, fontWeight: '700' },
  blockedText: { color: theme.colors.textDim, fontSize: 10, textAlign: 'right' },
});
