import React, { useState, useRef } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View, Pressable, } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Button from './src/components/Button';
import Header from './src/components/Header';
import ProgressBar from './src/components/ProgressBar';
import VocabularyCard from './src/components/VocabularyCard';
import { getColorSwatch } from './src/data/colors';
import Flashcard from './src/components/Flashcard';
import QuestionCard from './src/components/QuestionCard';
import { useReviewProgress } from './src/hooks/useReviewProgress';
import { allVocabulary, lessonContent, type LessonId } from './src/data/lessonContent';
import { useLesson } from './src/hooks/useLesson';
import HomeScreen from './src/screens/HomeScreen';
import LessonsScreen from './src/screens/LessonsScreen';
import BottomNavigation, { type Tab } from './src/components/BottomNavigation';
import { useReviewSession } from './src/hooks/useReviewSession';

import StreakCard from './src/components/StreakCard';
import { useStreak } from './src/hooks/useStreak';
import ExperienceCard from './src/components/ExperienceCard';
import { useExperience, XP } from './src/hooks/useExperience';
import { useCourseProgress, PASS_THRESHOLD } from './src/hooks/useCourseProgress';

import AchievementsCard from './src/components/AchievementsCard';
import { useAchievements } from './src/hooks/useAchievements';

import ListeningCard from './src/components/ListeningCard';
import { createListeningQuestions, type ListeningQuestion } from './src/services/listening';

import WritingCard from './src/components/WritingCard';
import { createWritingQuestions, type WritingQuestion } from './src/services/writing';

import SpeakingCard from './src/components/SpeakingCard';
import type { SpeakingExercise } from './src/types/speaking';
import { SPEAKING_XP, normalizeSpeech } from './src/services/speaking';

type Phase = Tab | 'speaking' | 'writing' | 'listening' | 'learn' | 'quiz' | 'result' | 'flashcard';
export default function App() {
    // 3. Estados da aplicação
    const [phase, setPhase] = useState<Phase>('home');
    const [listeningQuestions, setListeningQuestions] = useState<ListeningQuestion[]>([]);
    const [speakingExercises, setSpeakingExercises] = useState<SpeakingExercise[]>([]);
    const [writingQuestions, setWritingQuestions] = useState<WritingQuestion[]>([]);
    const {
        vocabulary, questions, wordIndex, questionIndex, score,
        selectedAnswer, currentWord, currentQuestion,
        isLastWord, isLastQuestion,
        nextWord: advanceWord,
        answerQuestion: submitAnswer,
        nextQuestion: advanceQuestion,
        resetLesson, selectLesson, lesson, lessonId,
    } = useLesson();
    const { isLoaded, error, dueReviews, registerAnswer, } = useReviewProgress();
    const {
        dueVocabulary,
        currentReviewWord,
        reviewIndex,
        reviewTotal,
        showTranslation,
        startSession,
        revealTranslation,
        answerSession,
    } = useReviewSession({ vocabulary: allVocabulary, dueReviews, isLoaded, registerAnswer });
    const { completed, courseLoaded, courseError, isUnlocked, completeLesson } = useCourseProgress();
    const { totalXp, level, levelXp, xpLoaded, xpError, addXp, retryXpSave } = useExperience(completed.length);
    const { streakLoaded, streakError, registerStudy, retryStreakSave, currentStreak, bestStreak, studiedToday } = useStreak();
    const medals = useAchievements({ completed: completed.length, xp: totalXp, bestStreak }, courseLoaded && xpLoaded && streakLoaded);
    const answerLock = useRef(false);
    const reviewLock = useRef(false);
    const [finishing, setFinishing] = useState(false);
    const finishLock = useRef(false);
    const ready = isLoaded && courseLoaded && xpLoaded && streakLoaded && medals.loaded;
    const colorSwatch = currentWord ? getColorSwatch(currentWord.id) : undefined;
    const passed = questions.length > 0 && score / questions.length >= PASS_THRESHOLD;
    // Coordenação entre os Hooks e as telas
    function nextWord() {
        if (isLastWord) {
            if (ready) setPhase('quiz');
        } else {
            advanceWord();
        }
    }

    function answerQuestion(option: string) {
        if (!ready || answerLock.current) return;
        const result = submitAnswer(option);
        if (result !== null) {
            answerLock.current = true;
            registerAnswer(result.vocabularyId, result.isCorrect);
            registerStudy();
            if (result.isCorrect) addXp(XP.correctAnswer);
        }
    }

    async function nextQuestion() {
        if (selectedAnswer === null || finishLock.current) return;
        if (isLastQuestion) {
            if (passed) {
                finishLock.current = true;
                setFinishing(true);
                try {
                    if (!(await completeLesson(lessonId))) return;
                    if (score === questions.length) medals.recordPerfect();
                } finally {
                    finishLock.current = false;
                    setFinishing(false);
                }
            }
            setPhase('result');
        } else {
            advanceQuestion();
            answerLock.current = false;
        }
    }

    // Revisão diária
    function startReview() {
        if (ready && startSession()) {
            reviewLock.current = false;
            setPhase('flashcard');
        }
    }

    function answerReview(isCorrect: boolean) {
        if (!ready || !currentReviewWord || !showTranslation || reviewLock.current) return;
        reviewLock.current = true;
        registerStudy();
        if (isCorrect) { addXp(XP.correctReview); medals.recordCorrectReview(); }
        if (answerSession(isCorrect)) setPhase('review');
    }
    function restartLesson() {
        answerLock.current = false;
        resetLesson();
        setPhase('learn');
    }
    function startLesson(id: LessonId) {
        if (!ready || !isUnlocked(id)) return;
        answerLock.current = false;
        selectLesson(id);
        setPhase('learn');
    }
    const activeTab: Tab | null =
        phase === 'home' || phase === 'lessons' || phase === 'review' || phase === 'profile'
            ? phase : null;
    return (<SafeAreaView style={styles.container}>
      <StatusBar style="dark"/>

      <ScrollView keyboardShouldPersistTaps="handled" key={phase} style={{ flex: 1 }} contentContainerStyle={styles.content}>

        {/* Cabeçalho */}
       <Header label={phase === 'home' || phase === 'profile' ? 'ENGLISH' : phase === 'review' || phase === 'flashcard'
            ? 'DAILY REVIEW'
            : phase === 'lessons' ? 'ENGLISH' : `LESSON ${lesson.unit}`}/>
        {!isLoaded && !error && (<Text style={styles.subtitle}>
    Carregando seu progresso...
  </Text>)}

        {error && (<Text style={styles.errorMessage}>
    {error}
  </Text>)}
        {xpError && <Text style={styles.errorMessage}>{xpError}</Text>}
        {xpError && xpLoaded && <Button title="Salvar XP novamente" variant="secondary" onPress={retryXpSave} />}
        {!xpLoaded && !xpError && <Text style={styles.subtitle}>Carregando XP...</Text>}
        {(phase === 'home' || phase === 'profile') && (
          <ExperienceCard totalXp={totalXp} level={level} levelXp={levelXp} loaded={xpLoaded && courseLoaded} />
        )}
        {streakError && <Text style={styles.errorMessage}>{streakError}</Text>}
        {streakError && streakLoaded && <Button title="Salvar sequência novamente" variant="secondary" onPress={retryStreakSave} />}
        {(phase === 'home' || phase === 'profile') && (
          <StreakCard current={currentStreak} best={bestStreak} studiedToday={studiedToday} loaded={streakLoaded} />
        )}
        {medals.error && <Text style={styles.errorMessage}>{medals.error}</Text>}
        {medals.error && medals.loaded && <Button title="Salvar conquistas novamente" variant="secondary" onPress={medals.retrySave} />}
        {!medals.loaded && !medals.error && <Text style={styles.subtitle}>Carregando conquistas...</Text>}
        {courseError && <Text style={styles.errorMessage}>{courseError}</Text>}
        {!courseLoaded && !courseError && <Text style={styles.subtitle}>Carregando trilha...</Text>}
        {activeTab === null && phase !== 'flashcard' && (
          <View style={{ marginBottom: 16 }}>
            <Button title="Voltar ao início" variant="secondary" disabled={finishing} onPress={() => setPhase('home')} />
          </View>
        )}

        {phase === 'home' && (
          <HomeScreen
            vocabularyTotal={lessonContent.greetings.vocabulary.length}
            questionTotal={lessonContent.greetings.questions.length}
            pendingReviews={dueVocabulary.length}
            isLoaded={ready}
            onStartLesson={() => startLesson('greetings')}
            onOpenReview={() => setPhase('review')}
          />
        )}

        {phase === 'lessons' && (
          <LessonsScreen
            isLoaded={ready}
            completed={completed}
            isUnlocked={isUnlocked}
            onStartLesson={startLesson}
          />
        )}
        {phase === 'profile' && (
          <>
            <Text style={styles.title}>Meu perfil</Text>
            <AchievementsCard data={medals.data} loaded={medals.loaded} />
            <Text style={styles.subtitle}>Seu aprendizado de inglês.</Text>
            <View style={styles.exampleCard}>
              <Text style={styles.example}>Idioma: Inglês</Text>
              <Text style={styles.translation}>Curso para iniciantes</Text>
              <Text style={styles.example}>Revisões pendentes: {isLoaded ? dueVocabulary.length : '—'}</Text>
              <Text style={styles.translation}>Seu progresso de revisão é armazenado neste dispositivo.</Text>
            </View>
          </>
        )}
        {/* ETAPA 1: APRENDIZADO */}
        {phase === 'learn' && (<>
            <Text style={styles.eyebrow}>
              UNIT {lesson.unit} • {lesson.title.toUpperCase()}
            </Text>

            <Text style={styles.title}>
              {lesson.heading}
            </Text>

            <Text style={styles.subtitle}>
              {lesson.description}
            </Text>

            <ProgressBar current={wordIndex + 1} total={vocabulary.length} label="EXPRESSÃO"/>

            {colorSwatch && (
              <View accessible={false} style={{ height: 96, backgroundColor: colorSwatch, borderRadius: 18, borderWidth: 1, borderColor: '#94A3B8', marginBottom: 16 }} />
            )}
            <VocabularyCard word={currentWord}/>

         <Button title={isLastWord
                ? 'Começar exercício →'
                : 'Próxima expressão →'} disabled={isLastWord && !ready} onPress={nextWord}/>
        </>)}

        
        
    {/* ETAPA 2: EXERCÍCIOS */}
        {phase === 'quiz' && (<>
    <Text style={styles.eyebrow}>
      HORA DE PRATICAR
    </Text>

    <Text style={styles.title}>
      Teste seu conhecimento!
    </Text>

    <Text style={styles.subtitle}>
      Escolha a resposta correta para cada pergunta.
    </Text>

    <ProgressBar current={questionIndex + 1} total={questions.length} label="PERGUNTA"/>

    <QuestionCard question={currentQuestion} selectedAnswer={selectedAnswer} onAnswer={answerQuestion}/>

    <Button title={isLastQuestion
                ? 'Ver resultado'
                : 'Próxima pergunta →'} disabled={selectedAnswer === null || finishing} onPress={nextQuestion}/>
  </>)}


        {phase === 'listening' && (
          <ListeningCard questions={listeningQuestions} onAnswer={correct => {
            registerStudy();
            if (correct) addXp(XP.correctAnswer);
          }} onExit={() => setPhase('result')} />
        )}

        {phase === 'writing' && (
          <WritingCard questions={writingQuestions} onAnswer={correct => {
            if (!ready) return;
            registerStudy();
            if (correct) addXp(XP.correctAnswer);
          }} onExit={() => setPhase('result')} />
        )}

        {phase === 'speaking' && (
          <SpeakingCard exercises={speakingExercises} onCorrect={() => {
            if (!ready) return;
            registerStudy();
            addXp(SPEAKING_XP);
          }} onExit={() => setPhase('result')} />
        )}

        {/* ETAPA 3: RESULTADO */}
        {phase === 'result' && (<View style={styles.resultCard}>
            <Text style={styles.resultEmoji}>★</Text>

            <Text style={styles.eyebrow}>
              {passed ? 'LIÇÃO CONCLUÍDA' : 'TENTATIVA FINALIZADA'}
            </Text>

            <Text style={styles.title}>
              {passed ? 'Muito bem!' : 'Continue praticando!'}
            </Text>

            <Text style={styles.resultScore}>
              {score}/{questions.length}
            </Text>

            <Text style={styles.subtitle}>
              Você acertou {score} de {questions.length} perguntas.
            </Text>

            <Text style={styles.resultMessage}>
              {score === questions.length
                ? 'Excelente! Você acertou todas as perguntas.'
                : passed ? 'Meta atingida! Confira sua trilha.' : 'A meta é 80% de acertos. Tente novamente.'}
            </Text>

            {passed && ready && vocabulary.length >= 3 && <View style={{ marginBottom: 12, alignSelf: 'stretch' }}>
              <Button title="Praticar compreensão auditiva" onPress={() => {
                const items = createListeningQuestions(vocabulary);
                if (items.length) { setListeningQuestions(items); setPhase('listening'); }
              }} />
            </View>}
            {passed && ready && vocabulary.length > 0 && <View style={{ marginBottom: 12, alignSelf: 'stretch' }}>
              <Button title="Praticar escrita" onPress={() => {
                const items = createWritingQuestions(vocabulary);
                if (items.length) { setWritingQuestions(items); setPhase('writing'); }
              }} />
            </View>}
            {passed && ready && vocabulary.length > 0 && <View style={{ marginBottom: 12, alignSelf: 'stretch' }}>
              <Button title="Praticar expressão oral" onPress={() => {
                const seen = new Set<string>();
                const items = vocabulary.filter(word => {
                  const key = normalizeSpeech(word.english);
                  if (!key || seen.has(key)) return false;
                  seen.add(key);
                  return true;
                }).map(word => ({ id: word.id, english: word.english, portuguese: word.portuguese }));
                for (let i = items.length - 1; i > 0; i--) {
                  const j = Math.floor(Math.random() * (i + 1));
                  [items[i], items[j]] = [items[j], items[i]];
                }
                if (items.length) { setSpeakingExercises(items.slice(0, 5)); setPhase('speaking'); }
              }} />
            </View>}
            <Button title="Ver trilha de aprendizagem" onPress={() => setPhase('lessons')} />
            <View style={{ height: 12 }} />
            <Pressable style={styles.primaryButton} onPress={restartLesson}>
              <Text style={styles.primaryButtonText}>
                Refazer lição
              </Text>
            </Pressable>
            <Pressable style={styles.reviewButton} onPress={() => setPhase('review')}>
              <Text style={styles.reviewButtonText}>
                 Revisão diária ({dueVocabulary.length})
               </Text>
            </Pressable>
            </View>)}
            
    {/* ETAPA 4: REVISÃO DIÁRIA */}
        {phase === 'review' && (<>
    <Text style={styles.eyebrow}>
      DAILY REVIEW
    </Text>

    <Text style={styles.title}>
      Vamos revisar?
    </Text>

    <Text style={styles.subtitle}>
      Reforce as expressões que você aprendeu.
    </Text>

    <View style={styles.wordCard}>
      <Text style={styles.wordLabel}>
        REVISÕES PENDENTES
      </Text>

      <Text style={styles.english}>
        {dueVocabulary.length}
      </Text>

      <Text style={styles.portuguese}>
        Expressões para revisar
      </Text>
    </View>

    {dueVocabulary.length === 0 ? (<View style={styles.exampleCard}>
        <Text style={styles.example}>
          Tudo em dia!
        </Text>

        <Text style={styles.translation}>
          Você não possui revisões pendentes agora.
          Volte mais tarde para continuar praticando.
        </Text>
      </View>) : (dueVocabulary.map(word => (<View key={word.id} style={styles.exampleCard}>
          <Text style={styles.example}>
            {word.english}
          </Text>

          <Text style={styles.translation}>
            Revisão pendente
          </Text>
        </View>)))}
            {dueVocabulary.length > 0 && (<Pressable style={styles.primaryButton} onPress={startReview}>
    <Text style={styles.primaryButtonText}>
      Iniciar revisão
    </Text>
  </Pressable>)}
    <Pressable style={styles.primaryButton} onPress={restartLesson}>
      <Text style={styles.primaryButtonText}>
        Voltar para a lição
      </Text>
    </Pressable>
  </>)}


    {/* ETAPA 5: FLASHCARDS */}
        {phase === 'flashcard' && currentReviewWord && (<>
    <Text style={styles.eyebrow}>
      ACTIVE RECALL
    </Text>

    <Text style={styles.title}>
      Você consegue lembrar?
    </Text>

    <Text style={styles.subtitle}>
      Pense na tradução antes de revelar a resposta.
    </Text>

    <ProgressBar current={reviewIndex + 1} total={reviewTotal} label="EXPRESSÃO"/>

    <Flashcard word={currentReviewWord} revealed={showTranslation} onReveal={() => { if (!showTranslation) { reviewLock.current = false; revealTranslation(); } }} onAnswer={answerReview}/>
  </>)}


        <Text style={styles.footer}>
          RIAN • APRENDA. PRATIQUE. EVOLUA.
        </Text>

      </ScrollView>
      {activeTab !== null && (
        <BottomNavigation activeTab={activeTab} onChange={setPhase} />
      )}
    </SafeAreaView>);
}
// 9. Estilos visuais
const styles = StyleSheet.create({
    errorMessage: {
        color: '#DC2626',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    reviewButton: {
        borderWidth: 1,
        borderColor: '#20A879',
        padding: 16,
        borderRadius: 13,
        alignItems: 'center',
        marginTop: 15,
    },
    reviewButtonText: {
        color: '#16865D',
        fontSize: 15,
        fontWeight: 'bold',
    },
    container: {
        flex: 1,
        backgroundColor: '#F4F7FB',
    },
    content: {
        padding: 24,
        paddingBottom: 40,
    },
    eyebrow: {
        color: '#16865D',
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 1.3,
        marginBottom: 12,
    },
    title: {
        fontSize: 29,
        fontWeight: 'bold',
        color: '#14283F',
        marginBottom: 12,
    },
    subtitle: {
        color: '#64748B',
        fontSize: 15,
        lineHeight: 23,
        marginBottom: 24,
    },
    wordCard: {
        backgroundColor: '#14283F',
        padding: 27,
        borderRadius: 22,
        alignItems: 'center',
        marginBottom: 18,
    },
    wordLabel: {
        color: '#8FE1BC',
        fontSize: 11,
        fontWeight: 'bold',
        letterSpacing: 1.5,
    },
    english: {
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: 'bold',
        marginTop: 24,
        textAlign: 'center',
    },
    portuguese: {
        color: '#8FE1BC',
        fontSize: 19,
        marginTop: 8,
    },
    exampleCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 17,
        padding: 20,
        marginBottom: 22,
        borderWidth: 1,
        borderColor: '#E5EAF0',
    },
    example: {
        color: '#14283F',
        fontSize: 19,
        fontWeight: 'bold',
        marginTop: 12,
    },
    translation: {
        color: '#64748B',
        fontSize: 14,
        marginTop: 8,
    },
    primaryButton: {
        backgroundColor: '#20A879',
        padding: 18,
        borderRadius: 13,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    resultCard: {
        backgroundColor: '#FFFFFF',
        padding: 26,
        borderRadius: 22,
        alignItems: 'center',
        marginTop: 35,
    },
    resultEmoji: {
        color: '#20A879',
        fontSize: 55,
        marginBottom: 20,
    },
    resultScore: {
        color: '#16865D',
        fontSize: 55,
        fontWeight: 'bold',
        marginVertical: 15,
    },
    resultMessage: {
        color: '#14283F',
        textAlign: 'center',
        fontSize: 15,
        lineHeight: 23,
        marginBottom: 25,
    },
    footer: {
        color: '#94A3B8',
        fontSize: 10,
        fontWeight: 'bold',
        textAlign: 'center',
        letterSpacing: 1,
        marginTop: 35,
    },
});
