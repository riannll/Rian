import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { achievements, type AchievementData } from '../services/achievements';
import { colors, spacing, typography, radius } from '../constants/theme';
export default function AchievementsCard({ data, loaded }: { data: AchievementData; loaded: boolean }) {
  return <View style={styles.card}>
    <Text style={styles.title}>Minhas conquistas</Text>
    <Text style={styles.description}>{loaded ? `${data.unlocked.length} de ${achievements.length} desbloqueadas` : 'Aguardando dados...'}</Text>
    {achievements.map(item => {
      const unlocked = loaded && data.unlocked.includes(item.id);
      return <View key={item.id} style={styles.item}>
        <Text style={[styles.name, unlocked && styles.unlocked]}>{unlocked ? '★ ' : '○ '}{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.description}>{!loaded ? '—' : unlocked ? 'Conquistada' : 'Ainda não conquistada'}</Text>
      </View>;
    })}
  </View>;
}
const styles = StyleSheet.create({
  card: { backgroundColor: colors.surface, padding: spacing.lg, borderRadius: radius.lg, marginBottom: spacing.lg },
  title: { color: colors.primary, fontSize: typography.subtitle, fontWeight: 'bold' },
  description: { color: colors.textSecondary, fontSize: typography.body, marginTop: spacing.xs },
  item: { borderTopWidth: 1, borderColor: colors.border, paddingVertical: spacing.md, marginTop: spacing.sm },
  name: { color: colors.text, fontWeight: 'bold', fontSize: typography.body },
  unlocked: { color: colors.accentDark },
});
