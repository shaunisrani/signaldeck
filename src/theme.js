// SignalDeck theme — deep ink terminal with signal amber.
// Numbers are the product here, so the type system centers on a mono face.
export const theme = {
  colors: {
    bg: '#0E1116',        // deep ink
    surface: '#161B22',   // card
    surfaceAlt: '#1C232C',
    border: '#262E38',
    text: '#E8EAED',
    textDim: '#8B949E',
    accent: '#F5B841',    // signal amber — buys, highlights
    negative: '#E5534B',  // sells, drawdown
    positive: '#4CC38A',  // gains
    spy: '#5B7A99',       // benchmark line, deliberately muted
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 10 },
  font: {
    // System mono keeps the bundle dependency-free; swap for
    // JetBrains Mono via expo-font if you want the full look.
    mono: 'Menlo',
    monoAndroid: 'monospace',
  },
};
