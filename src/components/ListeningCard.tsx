import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import Button from './Button';
import ProgressBar from './ProgressBar';
import type { ListeningQuestion } from '../services/listening';
type Props = { questions: ListeningQuestion[]; onAnswer: (correct: boolean) => void; onExit: () => void };
export default function ListeningCard({ questions, onAnswer, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [heard, setHeard] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const answerLock = useRef(false);
  const playLock = useRef(false);
  const generation = useRef(0);
  const question = questions[index];
  useEffect(() => () => { generation.current++; void Speech.stop().catch(() => {}); }, []);
  async function play(rate: number) {
    if (!question || playLock.current) return;
    playLock.current = true;
    setPlaying(true); setError(null);
    const token = ++generation.current;
    const end = (success: boolean, message?: string) => {
      if (token !== generation.current) return;
      playLock.current = false; setPlaying(false);
      if (success) setHeard(true);
      if (message) setError(message);
    };
    try {
      await Speech.stop();
      if (token !== generation.current) return;
      Speech.speak(question.answer, { language: 'en-US', rate,
        onDone: () => end(true), onStopped: () => end(false),
        onError: () => end(false, 'Não foi possível reproduzir o áudio. Tente novamente.'),
      });
    } catch { end(false, 'Não foi possível reproduzir o áudio. Tente novamente.'); }
  }
  function answer(option: string) {
    if (!heard || playLock.current || answerLock.current || !question) return;
    answerLock.current = true; setSelected(option);
    const correct = option === question.answer;
    if (correct) setScore(s => s + 1);
    onAnswer(correct);
  }
  function next() {
    if (!answerLock.current || playLock.current) return;
    if (index === questions.length - 1) { setFinished(true); return; }
    answerLock.current = false; setIndex(i => i + 1); setSelected(null); setHeard(false); setError(null);
  }
  if (finished || !question) return <View style={styles.card}>
    <Text style={styles.title}>{finished ? 'Prática concluída!' : 'Não há expressões suficientes.'}</Text>
    {finished && <Text style={styles.score}>{score}/{questions.length}</Text>}
    <Button title="Voltar ao resultado" onPress={onExit} />
  </View>;
  return <View style={styles.card}>
    <Text style={styles.title}>O que você ouviu?</Text>
    <Text style={styles.body}>Escute e escolha a expressão em inglês.</Text>
    <ProgressBar current={index + 1} total={questions.length} label="LISTENING" />
    <View style={styles.audio}><Text style={styles.audioText}>{playing ? 'Reproduzindo…' : 'Escute a expressão'}</Text></View>
    <Button title="Ouvir expressão" disabled={playing} onPress={() => { void play(1); }} />
    <View style={styles.gap} />
    <Button title="Ouvir devagar" variant="secondary" disabled={playing} onPress={() => { void play(0.65); }} />
    {error && <Text style={styles.error}>{error}</Text>}
    {question.options.map(option => <View key={option} style={styles.gap}>
      <Button title={option} variant="secondary" disabled={!heard || playing || selected !== null} onPress={() => answer(option)} />
    </View>)}
    {selected !== null && <View style={styles.feedback}>
      <Text style={styles.title}>{selected === question.answer ? 'Resposta correta!' : 'Resposta correta:'}</Text>
      <Text style={styles.body}>{question.answer} — {question.translation}</Text>
      <Button title={index === questions.length - 1 ? 'Ver resultado' : 'Próxima pergunta'} disabled={playing} onPress={next} />
    </View>}
  </View>;
}
const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', padding: 20, borderRadius: 22 },
  title: { color: '#14283F', fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  body: { color: '#475569', fontSize: 15, marginBottom: 16 },
  score: { color: '#16865D', fontSize: 42, fontWeight: 'bold', marginBottom: 16 },
  audio: { backgroundColor: '#14283F', borderRadius: 18, padding: 24, marginVertical: 16, alignItems: 'center' },
  audioText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  gap: { marginTop: 12 }, feedback: { marginTop: 20 }, error: { color: '#DC2626', marginTop: 12 },
});
