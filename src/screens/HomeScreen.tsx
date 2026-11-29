import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { colors, spacing, typography, radius } from '../constants/theme';

interface HomeScreenProps {
  vocabularyTotal: number;
  questionTotal: number;
  pendingReviews: number;
  isLoaded: boolean;
  onStartLesson: () => void;
  onOpenReview: () => void;
}

export default function HomeScreen({
  vocabularyTotal,
  questionTotal,
  pendingReviews,
  isLoaded,
  onStartLesson,
  onOpenReview,
}: HomeScreenProps) {
  return (
    <View>
      <Text style={styles.title}>Vamos aprender inglês?</Text>
      <Text style={styles.subtitle}>Um pouco melhor a cada dia.</Text>
      <View style={styles.lesson}>
        <Text style={styles.eyebrow}>UNIT 01 • GREETINGS</Text>
        <Text style={styles.lessonTitle}>Primeiras expressões</Text>
        <Text style={styles.lessonDescription}>
          Aprenda a cumprimentar pessoas em inglês.
        </Text>
        <Text style={styles.details}>
          {vocabularyTotal} expressões • {questionTotal} perguntas
        </Text>
        <Button title="Começar lição →" onPress={onStartLesson} disabled={!isLoaded} />
      </View>
      <View style={styles.review}>
        <Text style={styles.reviewTitle}>Revisão diária</Text>
        <Text style={styles.count}>{isLoaded ? pendingReviews : '—'}</Text>
        <Text style={styles.subtitle}>
          {!isLoaded ? 'Progresso indisponível no momento.' : pendingReviews === 0
            ? 'Nenhuma expressão pendente agora.'
            : 'Expressões prontas para revisar.'}
        </Text>
        <Button title="Abrir revisão" variant="secondary" onPress={onOpenReview} disabled={!isLoaded} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: typography.title, fontWeight: 'bold', marginBottom: spacing.sm },
  subtitle: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 23, marginBottom: spacing.xl },
  lesson: { backgroundColor: colors.primary, borderRadius: radius.xl, padding: spacing.xl, marginBottom: spacing.xl },
  eyebrow: { color: colors.accentLight, fontSize: typography.caption, fontWeight: 'bold', letterSpacing: 1 },
  lessonTitle: { color: colors.textInverse, fontSize: typography.subtitle, fontWeight: 'bold', marginTop: spacing.md },
  lessonDescription: { color: colors.textInverse, fontSize: typography.body, lineHeight: 23, marginTop: spacing.sm },
  details: { color: colors.accentLight, fontSize: typography.small, marginVertical: spacing.lg },
  review: { backgroundColor: colors.surface, borderRadius: radius.lg, borderColor: colors.border, borderWidth: 1, padding: spacing.xl },
  reviewTitle: { color: colors.text, fontSize: typography.subtitle, fontWeight: 'bold' },
  count: { color: colors.accentDark, fontSize: typography.heading, fontWeight: 'bold', marginVertical: spacing.sm },
});
