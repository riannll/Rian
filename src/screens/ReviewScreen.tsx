import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { colors, spacing, typography, radius } from '../constants/theme';
import { getWeeklyHistory } from '../services/reviewHistory';
import { getReviewDashboard } from '../services/reviewDashboard';
import { REVIEW_SESSION_LIMIT } from '../services/reviewQueue';
import type { ReviewProgress } from '../services/spacedRepetition';
import type { VocabularyItem } from '../types/vocabulary';

interface ReviewScreenProps {
  vocabulary: VocabularyItem[];
  progress: ReviewProgress[];
  isLoaded: boolean;
  canStart: boolean;
  error: string | null;
  onStartReview: () => void;
  onReturnToLesson: () => void;
}

export default function ReviewScreen({ vocabulary, progress, isLoaded, canStart, error, onStartReview, onReturnToLesson }: ReviewScreenProps) {
  if (!isLoaded) return <Text style={styles.subtitle}>{error ? 'Progresso indisponível.' : 'Carregando revisão...'}</Text>;
  const data = getReviewDashboard(vocabulary, progress);
  const history = getWeeklyHistory(progress.filter(record => vocabulary.some(word => word.id === record.vocabularyId)));
  const sessionSize = Math.min(data.dueCount, REVIEW_SESSION_LIMIT);
  const indicators = [
    { label: 'Vocabulário do curso', value: data.total },
    { label: 'Dominadas (nível 6)', value: data.mastered },
    { label: 'Em aprendizagem', value: data.learning },
    { label: 'Ainda sem respostas', value: data.unstudied },
    { label: 'Palavras difíceis', value: data.difficult },
    { label: 'Taxa de acertos', value: data.accuracy === null ? '—' : `${data.accuracy}%` },
  ];
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sua revisão</Text>
      <Text style={styles.subtitle}>Fortaleça o que você aprendeu.</Text>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>REVISÕES PENDENTES</Text>
        <Text style={styles.count}>{data.dueCount}</Text>
        <Text style={styles.heroText}>{data.dueCount ? 'Expressões prontas para revisar.' : 'Tudo em dia!'}</Text>
        {data.dueCount > 0 ? <>
          <Button title={`Iniciar revisão (${sessionSize})`} onPress={onStartReview} disabled={!canStart} />
          {data.dueCount > sessionSize && <Text style={styles.heroText}>{data.dueCount - sessionSize} expressões ficam para as próximas sessões.</Text>}
        </> : <Text style={styles.heroText}>{data.nextReview !== null ? `Próxima revisão: ${new Date(data.nextReview).toLocaleString('pt-BR')}` : 'Estude uma lição para começar.'}</Text>}
      </View>
      <Text style={styles.heading}>Seu vocabulário</Text>
      <View style={styles.grid}>
        {indicators.map(item => <View key={item.label} style={styles.stat}>
          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.subtitle}>{item.label}</Text>
        </View>)}
      </View>
      <Text style={styles.note}>Palavras difíceis: pelo menos 2 erros e 40% de erros ou mais. Esse grupo pode incluir palavras de outros indicadores. Domínio é um indicador do nível de revisão, não uma garantia de memorização.</Text>
      <Text style={styles.heading}>Últimos 7 dias</Text>
      <View style={styles.word}>
        <Text style={styles.wordTitle}>{history.total} respostas registradas</Text>
        <Text style={styles.subtitle}>{history.correct} acertos · {history.wrong} erros · {history.accuracy === null ? 'Sem taxa registrada' : `${history.accuracy}% de acertos`}</Text>
        {history.days.map(day => (
          <Text key={day.date} style={styles.detail}>{day.date.slice(8, 10)}/{day.date.slice(5, 7)}: {day.correct} acerto(s), {day.wrong} erro(s)</Text>
        ))}
        <Text style={styles.note}>Histórico registrado a partir desta atualização. Dias sem registros não comprovam ausência de estudo.</Text>
      </View>
      <Text style={styles.heading}>Próximas da fila</Text>
      {data.priorities.slice(0, REVIEW_SESSION_LIMIT).map(({ word, record, metrics }) => (
        <View key={word.id} style={styles.word}>
          <Text style={styles.wordTitle}>{word.english}</Text>
          <Text style={styles.subtitle}>{word.portuguese}</Text>
          <Text style={styles.detail}>{metrics.masteryLabel} · {record.wrongAnswers} erro(s) · Prioridade {metrics.priority}/100</Text>
          <View style={styles.track}><View style={[styles.fill, { width: `${metrics.priority}%` }]} /></View>
        </View>
      ))}
      {!data.dueCount && <Text style={styles.subtitle}>Nenhuma expressão pendente agora.</Text>}
      <Button title="Voltar para a lição" variant="secondary" onPress={onReturnToLesson} disabled={!canStart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md },
  title: { fontSize: typography.title, fontWeight: 'bold', color: colors.text },
  subtitle: { fontSize: typography.body, color: colors.textSecondary },
  hero: { backgroundColor: colors.primary, borderRadius: radius.xl, padding: spacing.xl, gap: spacing.md },
  eyebrow: { color: colors.accentLight, fontSize: typography.caption, fontWeight: 'bold' },
  count: { color: colors.textInverse, fontSize: typography.display, fontWeight: 'bold' },
  heroText: { color: colors.textInverse, fontSize: typography.body },
  heading: { color: colors.text, fontSize: typography.subtitle, fontWeight: 'bold', marginTop: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  stat: { flexBasis: '47%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.border },
  statValue: { color: colors.accentDark, fontSize: typography.heading, fontWeight: 'bold' },
  note: { fontSize: typography.small, color: colors.textSecondary, lineHeight: 18 },
  word: { backgroundColor: colors.surface, borderRadius: radius.md, padding: spacing.lg, gap: spacing.xs, borderWidth: 1, borderColor: colors.border },
  wordTitle: { color: colors.text, fontSize: typography.medium, fontWeight: 'bold' },
  detail: { color: colors.textSecondary, fontSize: typography.small },
  track: { height: 6, backgroundColor: colors.border, borderRadius: radius.full, overflow: 'hidden', marginTop: spacing.sm },
  fill: { height: '100%', backgroundColor: colors.accent, borderRadius: radius.full },
});
