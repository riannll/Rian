
import type { Question } from '../types/question';

export const questions: Question[] = [
  {
    vocabularyId: 'hello',
    question: 'Como dizemos "Olá" em inglês?',
    options: ['Goodbye', 'Hello', 'Good evening'],
    answer: 'Hello',
  },
  {
    vocabularyId: 'good-morning',
    question: 'O que significa "Good morning"?',
    options: ['Boa tarde', 'Boa noite', 'Bom dia'],
    answer: 'Bom dia',
  },
  {
    vocabularyId: 'good-afternoon',
    question: 'O que significa "Good afternoon"?',
    options: ['Bom dia', 'Boa tarde', 'Tchau'],
    answer: 'Boa tarde',
  },
  {
    vocabularyId: 'good-evening',
    question: 'Como cumprimentamos alguém à noite?',
    options: ['Good evening', 'Good morning', 'Goodbye'],
    answer: 'Good evening',
  },
  {
    vocabularyId: 'goodbye',
    question: 'Como dizemos "Tchau" em inglês?',
    options: ['Hello', 'Goodbye', 'Good morning'],
    answer: 'Goodbye',
  },
];
