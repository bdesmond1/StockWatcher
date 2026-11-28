import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { computeStats, getSignal } from '../analysis/chartStats';
import { colors, formatMoney } from '../theme';

const RATING_COLORS = {
  positive: colors.up,
  neutral: '#C98A00',
  negative: colors.down,
};

function Stat({ label, value, color }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, color && { color }]}>{value}</Text>
    </View>
  );
}

const pct = n => `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`;

// Stats grid + trend signal, both worked out from the chart's closing prices.
export default function ChartStats({ points }) {
  const stats = computeStats(points);
  const signal = getSignal(stats);
  if (!stats) return null;

  const ratingColor = RATING_COLORS[signal.rating];

  return (
    <>
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Stats</Text>
        <View style={styles.grid}>
          <Stat
            label="Period change"
            value={pct(stats.periodChangePct)}
            color={stats.periodChangePct >= 0 ? colors.up : colors.down}
          />
          <Stat label="From high" value={pct(stats.fromHighPct)} />
          <Stat label="High" value={formatMoney(stats.high)} />
          <Stat label="Low" value={formatMoney(stats.low)} />
          <Stat label="Average" value={formatMoney(stats.average)} />
          <Stat
            label="50-day avg"
            value={stats.sma50 !== null ? formatMoney(stats.sma50) : '–'}
          />
          <Stat
            label="RSI (14)"
            value={stats.rsi14 !== null ? stats.rsi14.toFixed(0) : '–'}
          />
          <Stat label="Volatility" value={`${stats.volatilityPct.toFixed(0)}%`} />
        </View>
      </View>

      <View style={[styles.card, { borderColor: ratingColor }]}>
        <Text style={styles.sectionTitle}>Chart signal</Text>
        <Text style={[styles.rating, { color: ratingColor }]}>{signal.label}</Text>

        {signal.reasons.map(r => (
          <Text key={r.text} style={styles.reason}>
            <Text style={{ color: r.good ? colors.up : colors.down }}>
              {r.good ? '▲ ' : '▼ '}
            </Text>
            {r.text}
          </Text>
        ))}
        {signal.cautions.map(c => (
          <Text key={c} style={styles.reason}>
            ⚠️ {c}
          </Text>
        ))}

        <Text style={styles.disclaimer}>
          Based only on the last {stats.days} days of prices. It doesn't consider
          earnings, valuation or news, and past prices don't predict future ones.
          Not financial advice.
        </Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 24,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: { fontSize: 14, fontWeight: '600', marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  stat: { width: '50%', paddingVertical: 6 },
  statLabel: { fontSize: 12, color: colors.muted },
  statValue: { fontSize: 16, fontWeight: '600', marginTop: 2 },
  rating: { fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
  reason: { fontSize: 14, marginVertical: 3 },
  disclaimer: { fontSize: 11, color: colors.muted, marginTop: 10 },
});
