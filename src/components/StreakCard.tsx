import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius } from '../constants/theme';

interface StreakCardProps {
  current: number;
  best: number;
  studiedToday: boolean;
  loaded: boolean;
}

export default function StreakCard({ current, best, studiedToday, loaded }: StreakCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>SEQUÊNCIA DE ESTUDO</Text>
      <Text style={styles.title}>{loaded ? `${current} ${current === 1 ? 'dia seguido' : 'dias seguidos'}` : '—'}</Text>
      <Text style={styles.subtitle}>{!loaded ? 'Aguardando seus dados...' : studiedToday ? 'Você já praticou hoje!' : 'Pratique hoje para manter ou iniciar sua sequência.'}</Text>
      <Text style={styles.record}>Recorde pessoal: {loaded ? `${best} ${best === 1 ? 'dia' : 'dias'}` : '—'}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.lg, padding: spacing.xl, marginBottom: spacing.lg },
  label: { color: '#B45309', fontSize: typography.caption, fontWeight: 'bold', letterSpacing: 1 },
  title: { color: colors.primary, fontSize: typography.title, fontWeight: 'bold', marginTop: spacing.sm },
  subtitle: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.sm },
  record: { color: colors.accentDark, fontSize: typography.body, fontWeight: 'bold', marginTop: spacing.lg },
});
