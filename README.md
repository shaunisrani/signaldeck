# SignalDeck

Mobile analytics companion for an XGBoost day-trading bot. Built with
React Native (Expo) to surface the bot's walk-forward evaluation —
equity curve vs SPY, per-fold metrics, and the live signal feed with
filter decisions — on a phone instead of a terminal.

## Why this exists

The bot's most important outputs are diagnostics: excess return vs
benchmark, sign accuracy per fold, and *which trades the filters
blocked and why*. SignalDeck keeps those honest numbers in front of
you. A blocked trade shows the exact filter that killed it (spread
floor, sign-accuracy gate), which is how the fold-4 zero-trade bug was
originally caught.

## Architecture

```
trading bot (Python / XGBoost)
        │  backtest results (pickle)
        ▼
scripts/export_metrics.py      ← the data-science ↔ mobile bridge
        │  writes
        ▼
src/data/backtest.json
        │  imported by
        ▼
React Native app (4 screens, custom SVG charts)
```

- **One native dependency**: `react-native-svg`. Charts and the bottom
  tab bar are hand-rolled — no chart library, no react-navigation.
- **Screens**: Dashboard (equity curve + headline stats), Signals
  (filterable feed with blocked-reason badges), Backtest (walk-forward
  fold table), Methodology.
- **Theming**: single token file (`src/theme.js`), dark terminal
  palette with a signal-amber accent; monospaced numerals throughout.

## Run it

```bash
npm install
npx expo start        # scan the QR code with Expo Go
```

## Refresh with real bot data

```bash
python scripts/export_metrics.py --results path/to/backtest_results.pkl
```

Adapt `load_results()` to your bot's persistence format. The app
renders whatever the JSON contains — no code changes needed for new
backtests.

## Resume / interview notes

- "Built a React Native companion app for my ML trading system that
  visualizes walk-forward cross-validation results and signal-filter
  decisions."
- Talking points: why excess-return-vs-SPY is the right metric, how
  the app surfaced the stacked-filter bug, why the charts are custom
  SVG (control over the y-scale sharing between series).
