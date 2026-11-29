import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const numbersVocabulary: VocabularyItem[] = [
  {
    "id": "number-1",
    "english": "One",
    "portuguese": "Um",
    "pronunciation": "Uân",
    "example": "One apple.",
    "translation": "Uma maçã."
  },
  {
    "id": "number-2",
    "english": "Two",
    "portuguese": "Dois",
    "pronunciation": "Tú",
    "example": "Two books.",
    "translation": "Dois livros."
  },
  {
    "id": "number-3",
    "english": "Three",
    "portuguese": "Três",
    "pronunciation": "Thrí",
    "example": "Three cats.",
    "translation": "Três gatos."
  },
  {
    "id": "number-4",
    "english": "Four",
    "portuguese": "Quatro",
    "pronunciation": "Fór",
    "example": "Four chairs.",
    "translation": "Quatro cadeiras."
  },
  {
    "id": "number-5",
    "english": "Five",
    "portuguese": "Cinco",
    "pronunciation": "Fáiv",
    "example": "Five students.",
    "translation": "Cinco estudantes."
  },
  {
    "id": "number-6",
    "english": "Six",
    "portuguese": "Seis",
    "pronunciation": "Siks",
    "example": "Six pens.",
    "translation": "Seis canetas."
  },
  {
    "id": "number-7",
    "english": "Seven",
    "portuguese": "Sete",
    "pronunciation": "Séven",
    "example": "Seven days.",
    "translation": "Sete dias."
  },
  {
    "id": "number-8",
    "english": "Eight",
    "portuguese": "Oito",
    "pronunciation": "Êit",
    "example": "Eight doors.",
    "translation": "Oito portas."
  },
  {
    "id": "number-9",
    "english": "Nine",
    "portuguese": "Nove",
    "pronunciation": "Náin",
    "example": "Nine cars.",
    "translation": "Nove carros."
  },
  {
    "id": "number-10",
    "english": "Ten",
    "portuguese": "Dez",
    "pronunciation": "Ten",
    "example": "Ten minutes.",
    "translation": "Dez minutos."
  }
];

export const numbersQuestions: Question[] = [
  {
    "vocabularyId": "number-1",
    "question": "Qual número corresponde a \"One\"?",
    "options": [
      "1",
      "3",
      "6"
    ],
    "answer": "1"
  },
  {
    "vocabularyId": "number-2",
    "question": "Como dizemos \"Dois\" em inglês?",
    "options": [
      "Five",
      "Eight",
      "Two"
    ],
    "answer": "Two"
  },
  {
    "vocabularyId": "number-3",
    "question": "Qual número corresponde a \"Three\"?",
    "options": [
      "8",
      "3",
      "5"
    ],
    "answer": "3"
  },
  {
    "vocabularyId": "number-4",
    "question": "Como dizemos \"Quatro\" em inglês?",
    "options": [
      "Four",
      "Seven",
      "Ten"
    ],
    "answer": "Four"
  },
  {
    "vocabularyId": "number-5",
    "question": "Qual número corresponde a \"Five\"?",
    "options": [
      "7",
      "10",
      "5"
    ],
    "answer": "5"
  },
  {
    "vocabularyId": "number-6",
    "question": "Como dizemos \"Seis\" em inglês?",
    "options": [
      "Two",
      "Six",
      "Nine"
    ],
    "answer": "Six"
  },
  {
    "vocabularyId": "number-7",
    "question": "Qual número corresponde a \"Seven\"?",
    "options": [
      "7",
      "9",
      "2"
    ],
    "answer": "7"
  },
  {
    "vocabularyId": "number-8",
    "question": "Como dizemos \"Oito\" em inglês?",
    "options": [
      "One",
      "Four",
      "Eight"
    ],
    "answer": "Eight"
  },
  {
    "vocabularyId": "number-9",
    "question": "Qual número corresponde a \"Nine\"?",
    "options": [
      "4",
      "9",
      "1"
    ],
    "answer": "9"
  },
  {
    "vocabularyId": "number-10",
    "question": "Como dizemos \"Dez\" em inglês?",
    "options": [
      "Ten",
      "Three",
      "Six"
    ],
    "answer": "Ten"
  }
];
