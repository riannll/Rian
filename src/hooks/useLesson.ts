import { useState } from 'react';
import { lessonContent, type LessonId } from '../data/lessonContent';

export function useLesson() {
  const [lessonId, setLessonId] = useState<LessonId>('greetings');
  const [wordIndex, setWordIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const lesson = lessonContent[lessonId];
  const { vocabulary, questions } = lesson;
  const currentWord = vocabulary[wordIndex];
  const currentQuestion = questions[questionIndex];
  const isLastWord = wordIndex === vocabulary.length - 1;
  const isLastQuestion = questionIndex === questions.length - 1;
  function nextWord() {
    if (isLastWord) return false;
    setWordIndex(previous => Math.min(previous + 1, vocabulary.length - 1));
    return true;
  }
  function answerQuestion(option: string) {
    if (selectedAnswer !== null || !currentQuestion.options.includes(option)) return null;
    setSelectedAnswer(option);
    const isCorrect = option === currentQuestion.answer;
    if (isCorrect) setScore(previous => previous + 1);
    return { vocabularyId: currentQuestion.vocabularyId, isCorrect };
  }
  function nextQuestion() {
    if (selectedAnswer === null || isLastQuestion) return false;
    setQuestionIndex(previous => Math.min(previous + 1, questions.length - 1));
    setSelectedAnswer(null);
    return true;
  }
  function resetLesson() {
    setWordIndex(0);
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
  }
  function selectLesson(id: LessonId) {
    setLessonId(id);
    resetLesson();
  }
  return { lesson, lessonId, vocabulary, questions, wordIndex, questionIndex, score,
    selectedAnswer, currentWord, currentQuestion, isLastWord, isLastQuestion,
    nextWord, answerQuestion, nextQuestion, resetLesson, selectLesson };
}
