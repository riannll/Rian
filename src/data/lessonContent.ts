import { basicConversationsVocabulary, basicConversationsQuestions } from './basicConversations';
import { dailyRoutineVocabulary, dailyRoutineQuestions } from './dailyRoutine';
import { vocabulary } from './vocabulary';
import { questions } from './questions';
import { introductionsVocabulary, introductionsQuestions } from './introductions';
import { numbersVocabulary, numbersQuestions } from './numbers';
import { colorsVocabulary, colorsQuestions } from './colors';
import { familyVocabulary, familyQuestions } from './family';
export const lessonContent = {
  greetings: { vocabulary, questions, unit: '01', title: 'Greetings', heading: "Let's say hello!", description: 'Vamos aprender a cumprimentar as pessoas em inglês.' },
  introductions: { vocabulary: introductionsVocabulary, questions: introductionsQuestions, unit: '02', title: 'Introductions', heading: 'Vamos nos apresentar!', description: 'Aprenda a dizer seu nome e conhecer novas pessoas.' },
  numbers: { vocabulary: numbersVocabulary, questions: numbersQuestions, unit: '03', title: 'Numbers', heading: 'Vamos aprender a contar!', description: 'Aprenda os números de um a dez em inglês.' },
  colors: { vocabulary: colorsVocabulary, questions: colorsQuestions, unit: '04', title: 'Colors', heading: 'Vamos aprender as cores!', description: 'Aprenda dez cores em inglês.' },
  family: { vocabulary: familyVocabulary, questions: familyQuestions, unit: '05', title: 'Family', heading: 'Vamos falar sobre a família!', description: 'Aprenda a apresentar membros da família em inglês.' },
  'daily-routine': { vocabulary: dailyRoutineVocabulary, questions: dailyRoutineQuestions, unit: '06', title: 'Daily routine', heading: 'Vamos falar sobre a rotina!', description: 'Aprenda a descrever atividades do dia a dia em inglês.' },
  'basic-conversations': { vocabulary: basicConversationsVocabulary, questions: basicConversationsQuestions, unit: '07', title: 'Basic conversations', heading: 'Vamos conversar!', description: 'Aprenda a pedir ajuda, agradecer e conversar em situações cotidianas.' },
};
export type LessonId = keyof typeof lessonContent;
export function isLessonId(id: string): id is LessonId {
  return Object.prototype.hasOwnProperty.call(lessonContent, id);
}
export const allVocabulary = [...vocabulary, ...introductionsVocabulary, ...numbersVocabulary, ...colorsVocabulary, ...familyVocabulary, ...dailyRoutineVocabulary, ...basicConversationsVocabulary];
