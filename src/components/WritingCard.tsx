import React, { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import Button from './Button';
import ProgressBar from './ProgressBar';
import { isWritingCorrect, normalizeAnswer, type WritingQuestion } from '../services/writing';

type Props = { questions: WritingQuestion[]; onAnswer: (correct: boolean) => void; onExit: () => void };
export default function WritingCard({ questions, onAnswer, onExit }: Props) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const lock = useRef(false);
  const nextLock = useRef(false);
  const question = questions[index];
  function verify() {
    if (!question || lock.current || !normalizeAnswer(input)) return;
    lock.current = true;
    nextLock.current = false;
    const correct = isWritingCorrect(input, question.answer);
    setChecked(correct);
    if (correct) setScore(n => n + 1);
    onAnswer(correct);
  }
  function next() {
    if (checked === null || nextLock.current) return;
    nextLock.current = true;
    if (index + 1 >= questions.length) { setFinished(true); return; }
    setIndex(n => n + 1);
    setInput('');
    setChecked(null);
    lock.current = false;
  }
  if (!question || finished) return <View style={styles.card}>
    <Text style={styles.title}>{finished ? 'Atividade concluída' : 'Nenhuma expressão disponível'}</Text>
    {finished && <Text style={styles.title}>{score}/{questions.length} acertos</Text>}
    <Button title="Voltar ao resultado" onPress={onExit} />
  </View>;
  return <View>
    <Text style={styles.title}>Escreva em inglês</Text>
    <ProgressBar current={index + 1} total={questions.length} label="PERGUNTA" />
    <View style={styles.prompt}><Text style={styles.label}>TRADUZA A EXPRESSÃO</Text><Text style={styles.word}>{question.prompt}</Text></View>
    <TextInput style={styles.input} accessibilityLabel="Resposta em inglês" placeholder="Digite em inglês..." placeholderTextColor="#64748B" autoCorrect={false} autoCapitalize="none" editable={checked === null} value={input} onChangeText={setInput} onSubmitEditing={verify} returnKeyType="done" />
    {checked === null ? <Button title="Verificar resposta" disabled={!normalizeAnswer(input)} onPress={verify} /> : <View style={styles.card}>
      <Text accessibilityLiveRegion="polite" style={{ color: checked ? '#16865D' : '#991B1B', fontWeight: 'bold', marginBottom: 12 }}>{checked ? 'Resposta correta!' : 'Resposta esperada: ' + question.answer}</Text>
      <Button title={index + 1 === questions.length ? 'Ver resultado' : 'Próxima pergunta'} onPress={next} />
    </View>}
  </View>;
}
const styles = StyleSheet.create({
  title: { fontSize: 26, fontWeight: 'bold', color: '#14283F', marginBottom: 16 },
  prompt: { backgroundColor: '#14283F', borderRadius: 22, padding: 24, marginVertical: 16 },
  label: { color: '#8FE1BC', fontSize: 12, fontWeight: 'bold', marginBottom: 12 },
  word: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold' },
  input: { backgroundColor: '#FFFFFF', color: '#14283F', borderWidth: 1, borderColor: '#94A3B8', borderRadius: 12, padding: 16, fontSize: 18, marginBottom: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 20, marginTop: 12 },
});
