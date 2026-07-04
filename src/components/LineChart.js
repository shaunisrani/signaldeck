// LineChart — hand-rolled with react-native-svg, no chart library.
// Renders one or two series with a shared y-scale, gridlines, and
// end-of-line value labels. Kept generic so any {labels, series} works.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Polyline, Line, Text as SvgText, Circle } from 'react-native-svg';
import { theme } from '../theme';

const PAD = { top: 16, right: 44, bottom: 24, left: 8 };

function scale(values, min, max, size, invert = false) {
  const span = max - min || 1;
  return values.map((v) => {
    const t = (v - min) / span;
    return invert ? size - t * size : t * size;
  });
}

export default function LineChart({
  labels,
  series, // [{ name, data, color }]
  height = 220,
  width = 340,
}) {
  const plotW = width - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;

  const all = series.flatMap((s) => s.data);
  const min = Math.min(...all);
  const max = Math.max(...all);

  const xs = scale(
    labels.map((_, i) => i),
    0,
    labels.length - 1,
    plotW
  );

  const gridYs = [0, 0.25, 0.5, 0.75, 1].map((t) => PAD.top + t * plotH);

  return (
    <View>
      <Svg width={width} height={height}>
        {gridYs.map((y, i) => (
          <Line
            key={i}
            x1={PAD.left}
            y1={y}
            x2={PAD.left + plotW}
            y2={y}
            stroke={theme.colors.border}
            strokeWidth={1}
          />
        ))}

        {series.map((s) => {
          const ys = scale(s.data, min, max, plotH, true);
          const points = xs
            .map((x, i) => `${PAD.left + x},${PAD.top + ys[i]}`)
            .join(' ');
          const lastX = PAD.left + xs[xs.length - 1];
          const lastY = PAD.top + ys[ys.length - 1];
          return (
            <React.Fragment key={s.name}>
              <Polyline
                points={points}
                fill="none"
                stroke={s.color}
                strokeWidth={2}
              />
              <Circle cx={lastX} cy={lastY} r={3} fill={s.color} />
              <SvgText
                x={lastX + 6}
                y={lastY + 4}
                fill={s.color}
                fontSize={11}
                fontFamily={theme.font.mono}
              >
                {s.data[s.data.length - 1].toFixed(1)}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>

      <View style={styles.legend}>
        {series.map((s) => (
          <View key={s.name} style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: s.color }]} />
            <Text style={styles.legendText}>{s.name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', gap: 16, marginTop: 4 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  swatch: { width: 10, height: 3, borderRadius: 2 },
  legendText: { color: theme.colors.textDim, fontSize: 12 },
});
