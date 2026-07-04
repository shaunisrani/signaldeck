// SignalDeck — mobile analytics for an XGBoost trading bot.
// Navigation is a hand-rolled bottom tab bar (no react-navigation)
// to keep the dependency tree to exactly one native module: react-native-svg.
import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, SafeAreaView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import DashboardScreen from './src/screens/DashboardScreen';
import SignalsScreen from './src/screens/SignalsScreen';
import BacktestScreen from './src/screens/BacktestScreen';
import MethodologyScreen from './src/screens/MethodologyScreen';
import { theme } from './src/theme';

const TABS = [
  { key: 'dashboard', label: 'Dashboard', screen: DashboardScreen },
  { key: 'signals', label: 'Signals', screen: SignalsScreen },
  { key: 'backtest', label: 'Backtest', screen: BacktestScreen },
  { key: 'method', label: 'Method', screen: MethodologyScreen },
];

export default function App() {
  const [active, setActive] = useState('dashboard');
  const Screen = TABS.find((t) => t.key === active).screen;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.brand}>SIGNALDECK</Text>
        <Text style={styles.brandSub}>sjhedge.com</Text>
      </View>

      <View style={styles.body}>
        <Screen />
      </View>

      <View style={styles.tabBar}>
        {TABS.map((t) => (
          <Pressable
            key={t.key}
            style={styles.tab}
            onPress={() => setActive(t.key)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active === t.key }}
          >
            <Text style={[styles.tabLabel, active === t.key && styles.tabLabelActive]}>
              {t.label}
            </Text>
            {active === t.key && <View style={styles.indicator} />}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const mono = Platform.OS === 'android' ? theme.font.monoAndroid : theme.font.mono;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  brand: { color: theme.colors.accent, fontFamily: mono, fontSize: 16, letterSpacing: 3, fontWeight: '700' },
  brandSub: { color: theme.colors.textDim, fontSize: 11 },
  body: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabLabel: { color: theme.colors.textDim, fontSize: 12 },
  tabLabelActive: { color: theme.colors.accent, fontWeight: '700' },
  indicator: {
    position: 'absolute',
    top: 0,
    height: 2,
    width: 32,
    backgroundColor: theme.colors.accent,
  },
});
