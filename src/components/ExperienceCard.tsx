import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography, radius } from '../constants/theme';
import { XP } from '../hooks/useExperience';
import ProgressBar from './ProgressBar';

interface ExperienceCardProps {
  totalXp: number;
  level: number;
  levelXp: number;
  loaded: boolean;
}
export default function ExperienceCard({ totalXp, level, levelXp, loaded }: ExperienceCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>SEU PROGRESSO</Text>
      {loaded ? (
        <>
          <View style={styles.row}>
            <Text style={styles.level}>Nível {level}</Text>
            <Text style={styles.xp}>{totalXp} XP</Text>
          </View>
          <ProgressBar current={levelXp} total={XP.perLevel} label="XP NO NÍVEL" />
          <Text style={styles.detail}>Faltam {XP.perLevel - levelXp} XP para o próximo nível.</Text>
        </>
      ) : <Text style={styles.detail}>XP indisponível no momento.</Text>}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.xl, padding: spacing.xl, marginBottom: spacing.xl },
  label: { color: colors.accentDark, fontSize: typography.caption, fontWeight: 'bold' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: spacing.md },
  level: { color: colors.primary, fontSize: typography.title, fontWeight: 'bold' },
  xp: { color: colors.accentDark, fontSize: typography.subtitle, fontWeight: 'bold' },
  detail: { color: colors.textSecondary, fontSize: typography.body },
});
