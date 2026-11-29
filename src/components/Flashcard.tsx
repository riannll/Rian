
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import * as Speech from 'expo-speech';

import Button from './Button';

import type {
  VocabularyItem,
} from '../types/vocabulary';

import {
  colors,
  spacing,
  typography,
  radius,
} from '../constants/theme';

interface FlashcardProps {
  word: VocabularyItem;
  revealed: boolean;
  onReveal: () => void;
  onAnswer: (isCorrect: boolean) => void;
}

export default function Flashcard({
  word,
  revealed,
  onReveal,
  onAnswer,
}: FlashcardProps) {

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
          QUAL É O SIGNIFICADO?
        </Text>

        <Text style={styles.english}>
          {word.english}
        </Text>

        <View style={styles.audioContainer}>
          <Button
            title="Ouvir pronúncia"
            onPress={speakWord}
          />
        </View>

        {revealed && (
          <>
            <View style={styles.separator} />

            <Text style={styles.portuguese}>
              {word.portuguese}
            </Text>
          </>
        )}

      </View>

      {!revealed ? (
        <Button
          title="Revelar tradução"
          onPress={onReveal}
        />
      ) : (
        <View style={styles.actions}>

          <Text style={styles.question}>
            Você conseguiu lembrar?
          </Text>

          <Button
            title="Lembrei"
            onPress={() => onAnswer(true)}
          />

          <Button
            title="Não lembrei"
            variant="danger"
            onPress={() => onAnswer(false)}
          />

        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    padding: spacing.xl,
    borderRadius: radius.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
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
    textAlign: 'center',
    marginVertical: spacing.xl,
  },

  portuguese: {
    color: colors.accentLight,
    fontSize: typography.subtitle,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#344B62',
    marginVertical: spacing.xl,
  },

  audioContainer: {
    width: '100%',
  },

  actions: {
    gap: spacing.md,
  },

  question: {
    color: colors.textSecondary,
    fontSize: typography.body,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
});
