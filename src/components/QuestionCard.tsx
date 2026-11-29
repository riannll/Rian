
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import type { Question } from '../types/question';

import {
  colors,
  spacing,
  typography,
  radius,
} from '../constants/theme';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswer: (option: string) => void;
}

export default function QuestionCard({
  question,
  selectedAnswer,
  onAnswer,
}: QuestionCardProps) {

  const answered = selectedAnswer !== null;

  const isCorrect = selectedAnswer === question.answer;

  return (
    <View style={styles.card}>

      <Text style={styles.question}>
        {question.question}
      </Text>

      {question.options.map(option => {

        const selected = selectedAnswer === option;
        const correct = option === question.answer;

        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{
              disabled: answered,
              selected,
            }}
            disabled={answered}
            onPress={() => onAnswer(option)}
            style={[
              styles.option,
              answered && correct && styles.correctOption,
              selected && !correct && styles.wrongOption,
            ]}
          >
            <Text style={styles.optionText}>
              {option}
            </Text>

            {answered && correct && (
              <Text style={styles.correctIcon}>
                ✓
              </Text>
            )}

            {selected && !correct && (
              <Text style={styles.wrongIcon}>
                ✕
              </Text>
            )}

          </Pressable>
        );
      })}

      {answered && (
        <Text
          style={[
            styles.feedback,
            {
              color: isCorrect
                ? colors.success
                : colors.danger,
            },
          ]}
        >
          {isCorrect
            ? 'Muito bem! Resposta correta.'
            : `A resposta correta é: ${question.answer}`}
        </Text>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: spacing.xl,
    borderRadius: radius.lg,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },

  question: {
    fontSize: typography.subtitle,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: spacing.xl,
    lineHeight: 28,
  },

  option: {
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  optionText: {
    color: colors.text,
    fontSize: typography.body,
    fontWeight: '600',
    flex: 1,
  },

  correctOption: {
    backgroundColor: colors.successLight,
    borderColor: colors.success,
  },

  wrongOption: {
    backgroundColor: colors.dangerLight,
    borderColor: colors.danger,
  },

  correctIcon: {
    color: colors.success,
    fontSize: typography.medium,
    fontWeight: 'bold',
  },

  wrongIcon: {
    color: colors.danger,
    fontSize: typography.medium,
    fontWeight: 'bold',
  },

  feedback: {
    fontSize: typography.body,
    fontWeight: 'bold',
    marginTop: spacing.sm,
    lineHeight: 22,
  },
});
