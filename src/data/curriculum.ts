export interface CurriculumLesson {
  id: string;
  title: string;
  translation: string;
  available: boolean;
}

export const curriculum: CurriculumLesson[] = [
  { id: 'greetings', title: 'Greetings', translation: 'Cumprimentos e saudações', available: true },
  { id: 'introductions', title: 'Introductions', translation: 'Apresentação pessoal', available: true },
  { id: 'numbers', title: 'Numbers', translation: 'Números', available: true },
  { id: 'colors', title: 'Colors', translation: 'Cores', available: true },
  { id: 'family', title: 'Family', translation: 'Família', available: true },
  { id: 'daily-routine', title: 'Daily routine', translation: 'Rotina diária', available: true },
  { id: 'basic-conversations', title: 'Basic conversations', translation: 'Conversas básicas', available: true },
];
