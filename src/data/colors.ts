import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const colorsVocabulary: VocabularyItem[] = [
  {
    "id": "color-red",
    "english": "Red",
    "portuguese": "Vermelho",
    "pronunciation": "Réd",
    "example": "A red apple.",
    "translation": "Uma maçã vermelha."
  },
  {
    "id": "color-blue",
    "english": "Blue",
    "portuguese": "Azul",
    "pronunciation": "Blu",
    "example": "A blue car.",
    "translation": "Um carro azul."
  },
  {
    "id": "color-green",
    "english": "Green",
    "portuguese": "Verde",
    "pronunciation": "Grín",
    "example": "A green leaf.",
    "translation": "Uma folha verde."
  },
  {
    "id": "color-yellow",
    "english": "Yellow",
    "portuguese": "Amarelo",
    "pronunciation": "Ié-lou",
    "example": "A yellow banana.",
    "translation": "Uma banana amarela."
  },
  {
    "id": "color-orange",
    "english": "Orange",
    "portuguese": "Laranja",
    "pronunciation": "Ó-rindj",
    "example": "An orange bag.",
    "translation": "Uma bolsa laranja."
  },
  {
    "id": "color-purple",
    "english": "Purple",
    "portuguese": "Roxo",
    "pronunciation": "Pâr-pol",
    "example": "A purple shirt.",
    "translation": "Uma camisa roxa."
  },
  {
    "id": "color-pink",
    "english": "Pink",
    "portuguese": "Rosa",
    "pronunciation": "Pink",
    "example": "A pink flower.",
    "translation": "Uma flor rosa."
  },
  {
    "id": "color-black",
    "english": "Black",
    "portuguese": "Preto",
    "pronunciation": "Blék",
    "example": "A black cat.",
    "translation": "Um gato preto."
  },
  {
    "id": "color-white",
    "english": "White",
    "portuguese": "Branco",
    "pronunciation": "Uáit",
    "example": "A white cup.",
    "translation": "Uma xícara branca."
  },
  {
    "id": "color-brown",
    "english": "Brown",
    "portuguese": "Marrom",
    "pronunciation": "Bráun",
    "example": "A brown dog.",
    "translation": "Um cachorro marrom."
  }
];

export const colorsQuestions: Question[] = [
  {
    "vocabularyId": "color-red",
    "question": "O que significa \"Red\"?",
    "options": [
      "Vermelho",
      "Amarelo",
      "Preto"
    ],
    "answer": "Vermelho"
  },
  {
    "vocabularyId": "color-blue",
    "question": "Como dizemos \"Azul\" em inglês?",
    "options": [
      "Orange",
      "White",
      "Blue"
    ],
    "answer": "Blue"
  },
  {
    "vocabularyId": "color-green",
    "question": "O que significa \"Green\"?",
    "options": [
      "Marrom",
      "Verde",
      "Roxo"
    ],
    "answer": "Verde"
  },
  {
    "vocabularyId": "color-yellow",
    "question": "Como dizemos \"Amarelo\" em inglês?",
    "options": [
      "Yellow",
      "Pink",
      "Red"
    ],
    "answer": "Yellow"
  },
  {
    "vocabularyId": "color-orange",
    "question": "O que significa \"Orange\"?",
    "options": [
      "Preto",
      "Azul",
      "Laranja"
    ],
    "answer": "Laranja"
  },
  {
    "vocabularyId": "color-purple",
    "question": "Como dizemos \"Roxo\" em inglês?",
    "options": [
      "Green",
      "Purple",
      "White"
    ],
    "answer": "Purple"
  },
  {
    "vocabularyId": "color-pink",
    "question": "O que significa \"Pink\"?",
    "options": [
      "Rosa",
      "Marrom",
      "Amarelo"
    ],
    "answer": "Rosa"
  },
  {
    "vocabularyId": "color-black",
    "question": "Como dizemos \"Preto\" em inglês?",
    "options": [
      "Red",
      "Orange",
      "Black"
    ],
    "answer": "Black"
  },
  {
    "vocabularyId": "color-white",
    "question": "O que significa \"White\"?",
    "options": [
      "Roxo",
      "Branco",
      "Azul"
    ],
    "answer": "Branco"
  },
  {
    "vocabularyId": "color-brown",
    "question": "Como dizemos \"Marrom\" em inglês?",
    "options": [
      "Brown",
      "Green",
      "Pink"
    ],
    "answer": "Brown"
  }
];

const swatches: Record<string, string> = {
  "color-red": "#EF4444",
  "color-blue": "#2563EB",
  "color-green": "#16A34A",
  "color-yellow": "#FACC15",
  "color-orange": "#F97316",
  "color-purple": "#9333EA",
  "color-pink": "#EC4899",
  "color-black": "#09090B",
  "color-white": "#FFFFFF",
  "color-brown": "#92400E"
};

export function getColorSwatch(id: string): string | undefined {
  return Object.prototype.hasOwnProperty.call(swatches, id) ? swatches[id] : undefined;
}
