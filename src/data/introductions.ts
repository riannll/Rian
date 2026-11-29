import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const introductionsVocabulary: VocabularyItem[] = [
  {
    "id": "intro-name",
    "english": "My name is...",
    "portuguese": "Meu nome é...",
    "pronunciation": "Mai nêim iz",
    "example": "My name is Ana.",
    "translation": "Meu nome é Ana."
  },
  {
    "id": "intro-ask-name",
    "english": "What's your name?",
    "portuguese": "Qual é o seu nome?",
    "pronunciation": "Uóts iór nêim?",
    "example": "Hi! What's your name?",
    "translation": "Oi! Qual é o seu nome?"
  },
  {
    "id": "intro-meet",
    "english": "Nice to meet you.",
    "portuguese": "Prazer em conhecer você.",
    "pronunciation": "Náis tu mít iu",
    "example": "Nice to meet you, Ana.",
    "translation": "Prazer em conhecer você, Ana."
  },
  {
    "id": "intro-how",
    "english": "How are you?",
    "portuguese": "Como você está?",
    "pronunciation": "Háu ar iu?",
    "example": "Hello! How are you?",
    "translation": "Olá! Como você está?"
  },
  {
    "id": "intro-fine",
    "english": "I'm fine, thank you.",
    "portuguese": "Estou bem, obrigado(a).",
    "pronunciation": "Aim fáin, thénk iu",
    "example": "I'm fine, thank you. And you?",
    "translation": "Estou bem, obrigado(a). E você?"
  }
];

export const introductionsQuestions: Question[] = [
  {
    "vocabularyId": "intro-name",
    "question": "O que significa \"My name is...\"?",
    "options": [
      "Prazer em conhecer você.",
      "Qual é o seu nome?",
      "Meu nome é..."
    ],
    "answer": "Meu nome é..."
  },
  {
    "vocabularyId": "intro-ask-name",
    "question": "O que significa \"What's your name?\"?",
    "options": [
      "Prazer em conhecer você.",
      "Qual é o seu nome?",
      "Como você está?"
    ],
    "answer": "Qual é o seu nome?"
  },
  {
    "vocabularyId": "intro-meet",
    "question": "O que significa \"Nice to meet you.\"?",
    "options": [
      "Prazer em conhecer você.",
      "Como você está?",
      "Estou bem, obrigado(a)."
    ],
    "answer": "Prazer em conhecer você."
  },
  {
    "vocabularyId": "intro-how",
    "question": "O que significa \"How are you?\"?",
    "options": [
      "Meu nome é...",
      "Estou bem, obrigado(a).",
      "Como você está?"
    ],
    "answer": "Como você está?"
  },
  {
    "vocabularyId": "intro-fine",
    "question": "O que significa \"I'm fine, thank you.\"?",
    "options": [
      "Meu nome é...",
      "Estou bem, obrigado(a).",
      "Qual é o seu nome?"
    ],
    "answer": "Estou bem, obrigado(a)."
  }
];
