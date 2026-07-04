import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { theme } from '../theme';

const mono = Platform.OS === 'android' ? theme.font.monoAndroid : theme.font.mono;

export default function StatCard({ label, value, tone = 'neutral' }) {
  const color =
    tone === 'positive'
      ? theme.colors.positive
      : tone === 'negative'
      ? theme.colors.negative
      : theme.colors.text;
  return (
    <View style={styles.card}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    flex: 1,
    minWidth: 140,
  },
  value: { fontFamily: mono, fontSize: 22, fontWeight: '600' },
  label: { color: theme.colors.textDim, fontSize: 12, marginTop: 4 },
});
