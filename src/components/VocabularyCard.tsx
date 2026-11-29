
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import * as Speech from 'expo-speech';

import type {
  VocabularyItem,
} from '../types/vocabulary';

import {
  colors,
  spacing,
  typography,
  radius,
} from '../constants/theme';

interface VocabularyCardProps {
  word: VocabularyItem;
}

export default function VocabularyCard({
  word,
}: VocabularyCardProps) {

  async function speakWord() {
    try {
      await Speech.stop();

      Speech.speak(word.english, {
        language: 'en-US',
        rate: 0.85,
      });
    } catch (error) {
      console.error('Erro ao reproduzir áudio:', error);
    }
  }

  return (
    <>
      <View style={styles.card}>

        <Text style={styles.label}>
          EM INGLÊS
        </Text>

        <Text style={styles.english}>
          {word.english}
        </Text>

        <Text style={styles.portuguese}>
          {word.portuguese}
        </Text>

        <View style={styles.separator} />

        <Text style={styles.label}>
          PRONÚNCIA APROXIMADA
        </Text>

        <Text style={styles.pronunciation}>
          {word.pronunciation}
        </Text>

        <Pressable
          accessibilityRole="button"
          style={styles.audioButton}
          onPress={speakWord}
        >
          <Text style={styles.audioButtonText}>
            ▶ Ouvir pronúncia
          </Text>
        </Pressable>

      </View>

      <View style={styles.exampleCard}>

        <Text style={styles.exampleLabel}>
          EXEMPLO DE USO
        </Text>

        <Text style={styles.example}>
          {word.example}
        </Text>

        <Text style={styles.translation}>
          {word.translation}
        </Text>

      </View>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    padding: spacing.xl,
    borderRadius: radius.xl,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },

  label: {
    color: colors.accentLight,
    fontSize: typography.caption,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },

  english: {
    color: colors.textInverse,
    fontSize: typography.heading,
    fontWeight: 'bold',
    marginTop: spacing.xl,
    textAlign: 'center',
  },

  portuguese: {
    color: colors.accentLight,
    fontSize: typography.subtitle,
    marginTop: spacing.sm,
    textAlign: 'center',
  },

  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#344B62',
    marginVertical: spacing.xl,
  },

  pronunciation: {
    color: colors.textInverse,
    fontSize: typography.medium,
    marginTop: spacing.md,
    textAlign: 'center',
  },

  audioButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    marginTop: spacing.xl,
  },

  audioButtonText: {
    color: colors.textInverse,
    fontSize: typography.body,
    fontWeight: 'bold',
  },

  exampleCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border,
  },

  exampleLabel: {
    color: colors.accentDark,
    fontSize: typography.caption,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  example: {
    color: colors.text,
    fontSize: typography.subtitle,
    fontWeight: 'bold',
    marginTop: spacing.md,
  },

  translation: {
    color: colors.textSecondary,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
});
