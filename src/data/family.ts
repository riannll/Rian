import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const familyVocabulary: VocabularyItem[] = [
  {
    "id": "family-mother",
    "english": "Mother",
    "portuguese": "Mãe",
    "pronunciation": "Mâ-dher",
    "example": "This is my mother.",
    "translation": "Esta é minha mãe."
  },
  {
    "id": "family-father",
    "english": "Father",
    "portuguese": "Pai",
    "pronunciation": "Fá-dher",
    "example": "This is my father.",
    "translation": "Este é meu pai."
  },
  {
    "id": "family-sister",
    "english": "Sister",
    "portuguese": "Irmã",
    "pronunciation": "Sís-ter",
    "example": "I have a sister.",
    "translation": "Eu tenho uma irmã."
  },
  {
    "id": "family-brother",
    "english": "Brother",
    "portuguese": "Irmão",
    "pronunciation": "Brâ-dher",
    "example": "I have two brothers.",
    "translation": "Eu tenho dois irmãos."
  },
  {
    "id": "family-grandmother",
    "english": "Grandmother",
    "portuguese": "Avó",
    "pronunciation": "Grénd-mâ-dher",
    "example": "My grandmother is here.",
    "translation": "Minha avó está aqui."
  },
  {
    "id": "family-grandfather",
    "english": "Grandfather",
    "portuguese": "Avô",
    "pronunciation": "Grénd-fá-dher",
    "example": "My grandfather is here.",
    "translation": "Meu avô está aqui."
  },
  {
    "id": "family-son",
    "english": "Son",
    "portuguese": "Filho",
    "pronunciation": "Sân",
    "example": "This is my son.",
    "translation": "Este é meu filho."
  },
  {
    "id": "family-daughter",
    "english": "Daughter",
    "portuguese": "Filha",
    "pronunciation": "Dó-ter",
    "example": "This is my daughter.",
    "translation": "Esta é minha filha."
  },
  {
    "id": "family-parents",
    "english": "Parents",
    "portuguese": "Pais",
    "pronunciation": "Pé-rents",
    "example": "These are my parents.",
    "translation": "Estes são meus pais."
  },
  {
    "id": "family-family",
    "english": "Family",
    "portuguese": "Família",
    "pronunciation": "Fé-mi-li",
    "example": "I love my family.",
    "translation": "Eu amo minha família."
  }
];

export const familyQuestions: Question[] = [
  {
    "vocabularyId": "family-mother",
    "question": "O que significa \"Mother\"?",
    "options": [
      "Mãe",
      "Pai",
      "Irmão"
    ],
    "answer": "Mãe"
  },
  {
    "vocabularyId": "family-father",
    "question": "Complete em inglês: \"This is my ___.\" (Este é meu pai.)",
    "options": [
      "sister",
      "father",
      "grandmother"
    ],
    "answer": "father"
  },
  {
    "vocabularyId": "family-sister",
    "question": "O que significa \"Sister\"?",
    "options": [
      "Irmão",
      "Avô",
      "Irmã"
    ],
    "answer": "Irmã"
  },
  {
    "vocabularyId": "family-brother",
    "question": "Complete: \"I have two ___.\" (Eu tenho dois irmãos.)",
    "options": [
      "brothers",
      "sisters",
      "parents"
    ],
    "answer": "brothers"
  },
  {
    "vocabularyId": "family-grandmother",
    "question": "O que significa \"Grandmother\"?",
    "options": [
      "Avô",
      "Avó",
      "Filha"
    ],
    "answer": "Avó"
  },
  {
    "vocabularyId": "family-grandfather",
    "question": "Complete em inglês: \"My ___ is here.\" (Meu avô está aqui.)",
    "options": [
      "son",
      "parents",
      "grandfather"
    ],
    "answer": "grandfather"
  },
  {
    "vocabularyId": "family-son",
    "question": "O que significa \"Son\"?",
    "options": [
      "Filho",
      "Filha",
      "Família"
    ],
    "answer": "Filho"
  },
  {
    "vocabularyId": "family-daughter",
    "question": "Complete em inglês: \"This is my ___.\" (Esta é minha filha.)",
    "options": [
      "parents",
      "daughter",
      "mother"
    ],
    "answer": "daughter"
  },
  {
    "vocabularyId": "family-parents",
    "question": "O que significa \"Parents\"?",
    "options": [
      "Família",
      "Pai",
      "Pais"
    ],
    "answer": "Pais"
  },
  {
    "vocabularyId": "family-family",
    "question": "Complete em inglês: \"I love my ___.\" (Eu amo minha família.)",
    "options": [
      "family",
      "mother",
      "sister"
    ],
    "answer": "family"
  }
];
