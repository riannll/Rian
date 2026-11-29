import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { lessonContent, isLessonId, type LessonId } from '../data/lessonContent';
import { curriculum } from '../data/curriculum';
import { colors, spacing, typography, radius } from '../constants/theme';

interface LessonsScreenProps {
  isLoaded: boolean;
  completed: LessonId[];
  isUnlocked: (id: LessonId) => boolean;
  onStartLesson: (id: LessonId) => void;
}

export default function LessonsScreen({
  isLoaded, onStartLesson, completed, isUnlocked,
}: LessonsScreenProps) {
  return (
    <View>
      <Text style={styles.eyebrow}>MÓDULO 01 • INGLÊS DO ZERO</Text>
      <Text style={styles.title}>Sua jornada de aprendizado</Text>
      <Text style={styles.subtitle}>Aprenda passo a passo, no seu ritmo.</Text>
      {curriculum.map((lesson, index) => {
        const id = lesson.id;
        const hasContent = lesson.available && isLessonId(id);
        const unlocked = hasContent && isUnlocked(id);
        const done = hasContent && completed.includes(id);
        return (
        <View key={lesson.id} style={[styles.card, unlocked && styles.available]}>
          <Text style={styles.eyebrow}>LIÇÃO {String(index + 1).padStart(2, '0')}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          <Text style={styles.subtitle}>{lesson.translation}</Text>
          {hasContent && isLessonId(id) ? (
            <>
              <Text style={styles.details}>{lessonContent[id].vocabulary.length} expressões • {lessonContent[id].questions.length} perguntas</Text>
              <Text style={styles.details}>{!isLoaded ? 'Carregando...' : done ? 'Concluída' : unlocked ? 'Disponível' : 'Bloqueada: conclua a lição anterior'}</Text>
              <Button title={done ? "Refazer lição" : "Começar lição →"} onPress={() => onStartLesson(id)} disabled={!isLoaded || !unlocked} />
            </>
          ) : (
            <Text style={styles.pending}>Em breve</Text>
          )}
        </View>
      ); })}
    </View>
  );
}

const styles = StyleSheet.create({
  eyebrow: { color: colors.accentDark, fontSize: typography.caption, fontWeight: 'bold', marginBottom: spacing.sm },
  title: { color: colors.text, fontSize: typography.title, fontWeight: 'bold', marginBottom: spacing.sm },
  subtitle: { color: colors.textSecondary, fontSize: typography.body, lineHeight: 23, marginBottom: spacing.md },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
  available: { borderColor: colors.accent },
  lessonTitle: { color: colors.text, fontSize: typography.subtitle, fontWeight: 'bold', marginBottom: spacing.sm },
  details: { color: colors.accentDark, fontSize: typography.small, marginBottom: spacing.md },
  pending: { color: colors.textSecondary, fontSize: typography.caption, fontWeight: 'bold' },
});
