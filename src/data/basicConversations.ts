import type { VocabularyItem } from '../types/vocabulary';
import type { Question } from '../types/question';

export const basicConversationsVocabulary: VocabularyItem[] = [
  {
    "id": "conversation-excuse",
    "english": "Excuse me.",
    "portuguese": "Com licença.",
    "pronunciation": "Ik-skíuz mi",
    "example": "Excuse me. Can you help me?",
    "translation": "Com licença. Você pode me ajudar?"
  },
  {
    "id": "conversation-help",
    "english": "Can you help me?",
    "portuguese": "Você pode me ajudar?",
    "pronunciation": "Kén iu hélp mi",
    "example": "Excuse me. Can you help me?",
    "translation": "Com licença. Você pode me ajudar?"
  },
  {
    "id": "conversation-sure",
    "english": "Sure!",
    "portuguese": "Claro!",
    "pronunciation": "Shur",
    "example": "Can you help me? Sure!",
    "translation": "Você pode me ajudar? Claro!"
  },
  {
    "id": "conversation-understand",
    "english": "I don’t understand.",
    "portuguese": "Eu não entendo.",
    "pronunciation": "Ai dount ân-der-sténd",
    "example": "Sorry, I don’t understand.",
    "translation": "Desculpe, eu não entendo."
  },
  {
    "id": "conversation-repeat",
    "english": "Can you repeat that?",
    "portuguese": "Você pode repetir isso?",
    "pronunciation": "Kén iu ri-pít dét",
    "example": "Can you repeat that, please?",
    "translation": "Você pode repetir isso, por favor?"
  },
  {
    "id": "conversation-slowly",
    "english": "Please speak slowly.",
    "portuguese": "Por favor, fale devagar.",
    "pronunciation": "Plíz spík slôu-li",
    "example": "I’m learning English. Please speak slowly.",
    "translation": "Estou aprendendo inglês. Por favor, fale devagar."
  },
  {
    "id": "conversation-where",
    "english": "Where is the bathroom?",
    "portuguese": "Onde fica o banheiro?",
    "pronunciation": "Uér iz dâ béth-rum",
    "example": "Excuse me. Where is the bathroom?",
    "translation": "Com licença. Onde fica o banheiro?"
  },
  {
    "id": "conversation-thanks",
    "english": "Thank you.",
    "portuguese": "Obrigado(a).",
    "pronunciation": "Thénk iu",
    "example": "Thank you for your help.",
    "translation": "Obrigado(a) pela ajuda."
  },
  {
    "id": "conversation-welcome",
    "english": "You’re welcome.",
    "portuguese": "De nada.",
    "pronunciation": "Iur uél-kâm",
    "example": "Thank you! You’re welcome.",
    "translation": "Obrigado(a)! De nada."
  },
  {
    "id": "conversation-later",
    "english": "See you later.",
    "portuguese": "Até mais.",
    "pronunciation": "Sí iu lêi-ter",
    "example": "Goodbye! See you later.",
    "translation": "Tchau! Até mais."
  }
];

export const basicConversationsQuestions: Question[] = [
  {
    "vocabularyId": "conversation-excuse",
    "question": "Como chamar a atenção de alguém educadamente?",
    "options": [
      "Good night.",
      "Excuse me.",
      "See you later."
    ],
    "answer": "Excuse me."
  },
  {
    "vocabularyId": "conversation-help",
    "question": "Complete: Can you ___ me? (Você pode me ajudar?)",
    "options": [
      "meet",
      "thank",
      "help"
    ],
    "answer": "help"
  },
  {
    "vocabularyId": "conversation-sure",
    "question": "Qual resposta indica que você aceita ajudar?",
    "options": [
      "Sure!",
      "I don’t understand.",
      "Goodbye."
    ],
    "answer": "Sure!"
  },
  {
    "vocabularyId": "conversation-understand",
    "question": "Como dizer “Eu não entendo”?",
    "options": [
      "I don’t understand.",
      "I study English.",
      "I go home."
    ],
    "answer": "I don’t understand."
  },
  {
    "vocabularyId": "conversation-repeat",
    "question": "Complete: Can you ___ that? (Você pode repetir isso?)",
    "options": [
      "help",
      "repeat",
      "study"
    ],
    "answer": "repeat"
  },
  {
    "vocabularyId": "conversation-slowly",
    "question": "Qual frase pede que alguém fale devagar?",
    "options": [
      "See you later.",
      "Thank you.",
      "Please speak slowly."
    ],
    "answer": "Please speak slowly."
  },
  {
    "vocabularyId": "conversation-where",
    "question": "Complete: Where is the ___? (Onde fica o banheiro?)",
    "options": [
      "bathroom",
      "family",
      "breakfast"
    ],
    "answer": "bathroom"
  },
  {
    "vocabularyId": "conversation-thanks",
    "question": "Como agradecer em inglês?",
    "options": [
      "Excuse me.",
      "Thank you.",
      "Sure!"
    ],
    "answer": "Thank you."
  },
  {
    "vocabularyId": "conversation-welcome",
    "question": "Qual resposta é adequada após “Thank you”?",
    "options": [
      "Good morning.",
      "Can you repeat that?",
      "You’re welcome."
    ],
    "answer": "You’re welcome."
  },
  {
    "vocabularyId": "conversation-later",
    "question": "Como dizer “Até mais”?",
    "options": [
      "See you later.",
      "Please speak slowly.",
      "Excuse me."
    ],
    "answer": "See you later."
  }
];
