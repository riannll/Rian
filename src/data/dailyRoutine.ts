import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const dailyRoutineVocabulary: VocabularyItem[] = [
  {
    "id": "routine-wake-up",
    "english": "I wake up.",
    "portuguese": "Eu acordo.",
    "pronunciation": "Ai uêik âp",
    "example": "I wake up at seven.",
    "translation": "Eu acordo às sete."
  },
  {
    "id": "routine-get-up",
    "english": "I get up.",
    "portuguese": "Eu me levanto.",
    "pronunciation": "Ai guét âp",
    "example": "I get up early.",
    "translation": "Eu me levanto cedo."
  },
  {
    "id": "routine-breakfast",
    "english": "I have breakfast.",
    "portuguese": "Eu tomo café da manhã.",
    "pronunciation": "Ai hév brék-fast",
    "example": "I have breakfast at home.",
    "translation": "Eu tomo café da manhã em casa."
  },
  {
    "id": "routine-work",
    "english": "I go to work.",
    "portuguese": "Eu vou trabalhar.",
    "pronunciation": "Ai gôu tu uârk",
    "example": "I go to work at eight.",
    "translation": "Eu vou trabalhar às oito."
  },
  {
    "id": "routine-study",
    "english": "I study English.",
    "portuguese": "Eu estudo inglês.",
    "pronunciation": "Ai stâ-di Ínglish",
    "example": "I study English every day.",
    "translation": "Eu estudo inglês todos os dias."
  },
  {
    "id": "routine-lunch",
    "english": "I have lunch.",
    "portuguese": "Eu almoço.",
    "pronunciation": "Ai hév lântch",
    "example": "I have lunch at noon.",
    "translation": "Eu almoço ao meio-dia."
  },
  {
    "id": "routine-home",
    "english": "I go home.",
    "portuguese": "Eu vou para casa.",
    "pronunciation": "Ai gôu hôum",
    "example": "I go home at five.",
    "translation": "Eu vou para casa às cinco."
  },
  {
    "id": "routine-dinner",
    "english": "I have dinner.",
    "portuguese": "Eu janto.",
    "pronunciation": "Ai hév dí-ner",
    "example": "I have dinner with my family.",
    "translation": "Eu janto com minha família."
  },
  {
    "id": "routine-brush-teeth",
    "english": "I brush my teeth.",
    "portuguese": "Eu escovo os dentes.",
    "pronunciation": "Ai brâsh mai títh",
    "example": "I brush my teeth every morning.",
    "translation": "Eu escovo os dentes todas as manhãs."
  },
  {
    "id": "routine-bed",
    "english": "I go to bed.",
    "portuguese": "Eu vou dormir.",
    "pronunciation": "Ai gôu tu béd",
    "example": "I go to bed at ten.",
    "translation": "Eu vou dormir às dez."
  }
];

export const dailyRoutineQuestions: Question[] = [
  {
    "vocabularyId": "routine-wake-up",
    "question": "Complete: \"I ___.\" (Eu acordo.)",
    "options": [
      "wake up",
      "go to bed",
      "have lunch"
    ],
    "answer": "wake up"
  },
  {
    "vocabularyId": "routine-get-up",
    "question": "Complete: \"I ___.\" (Eu me levanto.)",
    "options": [
      "study",
      "get up",
      "wake up"
    ],
    "answer": "get up"
  },
  {
    "vocabularyId": "routine-breakfast",
    "question": "Complete: \"I ___.\" (Eu tomo café da manhã.)",
    "options": [
      "have dinner",
      "go to work",
      "have breakfast"
    ],
    "answer": "have breakfast"
  },
  {
    "vocabularyId": "routine-work",
    "question": "Complete: \"I ___.\" (Eu vou trabalhar.)",
    "options": [
      "go to work",
      "go home",
      "go to bed"
    ],
    "answer": "go to work"
  },
  {
    "vocabularyId": "routine-study",
    "question": "Complete: \"I ___.\" (Eu estudo inglês.)",
    "options": [
      "have lunch",
      "study English",
      "get up"
    ],
    "answer": "study English"
  },
  {
    "vocabularyId": "routine-lunch",
    "question": "Complete: \"I ___.\" (Eu almoço.)",
    "options": [
      "have breakfast",
      "have dinner",
      "have lunch"
    ],
    "answer": "have lunch"
  },
  {
    "vocabularyId": "routine-home",
    "question": "Complete: \"I ___.\" (Eu vou para casa.)",
    "options": [
      "go home",
      "go to work",
      "study English"
    ],
    "answer": "go home"
  },
  {
    "vocabularyId": "routine-dinner",
    "question": "Complete: \"I ___.\" (Eu janto.)",
    "options": [
      "have lunch",
      "have dinner",
      "get up"
    ],
    "answer": "have dinner"
  },
  {
    "vocabularyId": "routine-brush-teeth",
    "question": "Complete: \"I ___.\" (Eu escovo os dentes.)",
    "options": [
      "go home",
      "wake up",
      "brush my teeth"
    ],
    "answer": "brush my teeth"
  },
  {
    "vocabularyId": "routine-bed",
    "question": "Complete: \"I ___.\" (Eu vou dormir.)",
    "options": [
      "go to bed",
      "go to work",
      "have breakfast"
    ],
    "answer": "go to bed"
  }
];
