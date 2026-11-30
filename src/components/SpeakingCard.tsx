import { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Speech from 'expo-speech';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import Button from './Button';
import ProgressBar from './ProgressBar';
import { evaluateSpeech } from '../services/speaking';
import type { SpeakingExercise, SpeakingResult } from '../types/speaking';

type Props = { exercises: SpeakingExercise[]; onCorrect: () => void; onExit: () => void };
type Mode = 'idle' | 'audio' | 'permission' | 'starting' | 'listening' | 'stopping';

export default function SpeakingCard({ exercises, onCorrect, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [mode, setMode] = useState<Mode>('idle');
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<SpeakingResult | null>(null);
  const [error, setError] = useState('');
  const modeRef = useRef<Mode>('idle');
  const alive = useRef(true);
  const finalText = useRef<string | null>(null);
  const failed = useRef(false);
  const rewarded = useRef(new Set<string>());
  const nextLock = useRef(false);
  const exercise = exercises[index];

  function changeMode(value: Mode) {
    modeRef.current = value;
    if (alive.current) setMode(value);
  }
  function active() {
    return alive.current && ['starting', 'listening', 'stopping'].includes(modeRef.current);
  }
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (modeRef.current === 'audio') void Speech.stop();
      if (['starting', 'listening', 'stopping'].includes(modeRef.current)) {
        ExpoSpeechRecognitionModule.abort();
      }
      modeRef.current = 'idle';
    };
  }, []);
  useSpeechRecognitionEvent('start', () => {
    if (active() && modeRef.current === 'starting') changeMode('listening');
  });
  useSpeechRecognitionEvent('result', event => {
    if (!active() || failed.current) return;
    const text = event.results[0]?.transcript ?? '';
    setTranscript(text);
    if (event.isFinal) finalText.current = text;
  });
  useSpeechRecognitionEvent('nomatch', () => {
    if (!active()) return;
    finalText.current = '';
  });
  useSpeechRecognitionEvent('error', event => {
    if (!active()) return;
    if (event.error === 'no-speech') {
      finalText.current = '';
    } else {
      failed.current = true;
      setError(`Não foi possível reconhecer a fala (${event.error}). Tente novamente.`);
    }
  });
  useSpeechRecognitionEvent('end', () => {
    if (!active()) return;
    changeMode('idle');
    if (!exercise || failed.current) return;
    const evaluation = evaluateSpeech(exercise.english, finalText.current ?? '');
    setResult(evaluation);
    if (evaluation.isCorrect && !rewarded.current.has(exercise.id)) {
      rewarded.current.add(exercise.id);
      onCorrect();
    }
  });

  async function start() {
    if (!exercise || modeRef.current !== 'idle' || rewarded.current.has(exercise.id)) return;
    changeMode('permission');
    setError(''); setResult(null); setTranscript('');
    finalText.current = null; failed.current = false;
    try {
      const permission = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
      if (!alive.current) return;
      if (!permission.granted) {
        setError('Autorize o microfone nas configurações do aplicativo e tente novamente.');
        changeMode('idle'); return;
      }
      changeMode('starting');
      ExpoSpeechRecognitionModule.start({ lang: 'en-US', interimResults: true, continuous: false, maxAlternatives: 1 });
    } catch (err) {
      if (!alive.current) return;
      setError(err instanceof Error ? err.message : String(err));
      changeMode('idle');
    }
  }
  function stop() {
    if (modeRef.current !== 'listening') return;
    changeMode('stopping');
    try { ExpoSpeechRecognitionModule.stop(); }
    catch (err) {
      failed.current = true;
      setError(String(err));
      ExpoSpeechRecognitionModule.abort();
    }
  }
  function listen() {
    if (!exercise || modeRef.current !== 'idle') return;
    changeMode('audio');
    const done = () => { if (alive.current && modeRef.current === 'audio') changeMode('idle'); };
    try {
      Speech.speak(exercise.english, { language: 'en-US', rate: 0.85, onDone: done, onStopped: done, onError: () => { if (alive.current) setError('Não foi possível reproduzir o áudio.'); done(); } });
    } catch (err) { setError(String(err)); done(); }
  }
  function next() {
    if (modeRef.current !== 'idle' || !exercise || !rewarded.current.has(exercise.id) || nextLock.current) return;
    nextLock.current = true;
    if (index + 1 >= exercises.length) { setFinished(true); return; }
    setResult(null); setTranscript(''); setError(''); setIndex(index + 1);
  }
  useEffect(() => { nextLock.current = false; }, [index]);

  if (finished || !exercise) return <View style={styles.card}>
    <Text style={styles.title}>{finished ? 'Prática concluída!' : 'Nenhuma expressão disponível'}</Text>
    {finished && <Text style={styles.text}>{rewarded.current.size}/{exercises.length} exercícios concluídos</Text>}
    <Button title="Voltar ao resultado" onPress={onExit} />
  </View>;
  const busy = mode !== 'idle';
  return <View>
    <Text style={styles.title}>Repita em inglês</Text>
    <ProgressBar current={index + 1} total={exercises.length} label="EXERCÍCIO" />
    <View style={styles.prompt}>
      <Text style={styles.label}>SPEAKING</Text>
      <Text style={styles.word}>{exercise.english}</Text>
      <Text style={styles.translation}>{exercise.portuguese}</Text>
    </View>
    <Button title={mode === 'audio' ? 'Reproduzindo...' : 'Ouvir pronúncia'} variant="secondary" disabled={busy} onPress={listen} />
    <View style={styles.space} />
    {!result?.isCorrect && <Button title={mode === 'listening' ? 'Parar reconhecimento' : mode === 'stopping' ? 'Processando...' : mode === 'starting' || mode === 'permission' ? 'Iniciando...' : 'Começar a falar'} disabled={busy && mode !== 'listening'} onPress={mode === 'listening' ? stop : start} />}
    <View style={styles.card}>
      <Text style={styles.text}>Sua resposta</Text>
      <Text style={styles.transcript}>{transcript || 'Aguardando sua voz...'}</Text>
      {mode === 'listening' && <Text style={styles.text}>Ouvindo... fale em inglês.</Text>}
      {result && <View style={styles.space}>
        <Text accessibilityLiveRegion="polite" style={[styles.feedback, { color: result.isCorrect ? '#16865D' : '#92400E' }]}>{result.feedback}</Text>
        <Text style={styles.text}>Similaridade textual: {result.similarity}%</Text>
      </View>}
      {!!error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
    </View>
    {result?.isCorrect && <Button title={index + 1 === exercises.length ? 'Ver resultado' : 'Próxima expressão'} disabled={busy} onPress={next} />}
    <View style={styles.space} />
    <Button title="Sair da prática" variant="secondary" disabled={mode === 'permission' || mode === 'starting' || mode === 'stopping'} onPress={onExit} />
  </View>;
}
const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: 'bold', color: '#14283F', marginBottom: 16 },
  prompt: { backgroundColor: '#14283F', borderRadius: 22, padding: 24, marginVertical: 16 },
  label: { color: '#8FE1BC', fontSize: 12, fontWeight: 'bold', marginBottom: 12 },
  word: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold' },
  translation: { color: '#DCE4EB', fontSize: 17, marginTop: 8 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 20, marginVertical: 16 },
  text: { color: '#64748B', fontSize: 15, marginBottom: 8 },
  transcript: { color: '#14283F', fontSize: 21, fontWeight: 'bold', marginBottom: 8 },
  feedback: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  error: { color: '#991B1B', marginTop: 8 },
  space: { marginTop: 12 },
});
