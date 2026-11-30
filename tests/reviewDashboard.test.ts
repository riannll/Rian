import { getReviewDashboard } from '../src/services/reviewDashboard';
import type { VocabularyItem } from '../src/types/vocabulary';
import type { ReviewProgress } from '../src/services/spacedRepetition';
const now = 1_800_000_000_000;
const word = (id: string): VocabularyItem => ({ id, english: id, portuguese: id, pronunciation: '', example: '', translation: '' });
const record = (id: string, level: number, correctAnswers: number, wrongAnswers: number, nextReview = now): ReviewProgress => ({ vocabularyId: id, level, correctAnswers, wrongAnswers, nextReview });
const vocabulary = ['hard','mastered','future','unseen','empty'].map(word);
const progress = [record('hard',0,1,3),record('mastered',6,6,0),record('future',2,2,0,now+1000),record('empty',0,0,0,now+2000),record('unknown',6,100,0)];
const snapshot = JSON.stringify([vocabulary,progress]);
const d = getReviewDashboard(vocabulary, progress, now);
const empty = getReviewDashboard(vocabulary, [], now);
const tests: [string, boolean][] = [
 ['Total do curso',d.total===5], ['Estudadas',d.studied===3], ['Dominadas',d.mastered===1], ['Aprendendo',d.learning===2], ['Sem respostas',d.unstudied===2], ['Dificeis',d.difficult===1], ['Taxa global ponderada',d.accuracy===75], ['Pendencias',d.dueCount===2], ['Ordem da fila',d.priorities.map(e=>e.word.id).join(',')==='hard,mastered'], ['Proxima revisao',d.nextReview===now+1000], ['Sem historico',empty.accuracy===null&&empty.dueCount===0&&empty.unstudied===5&&empty.nextReview===null], ['Sem duplicatas',getReviewDashboard([...vocabulary,word('hard')],[...progress,progress[0]],now).studied===3], ['Entradas preservadas',JSON.stringify([vocabulary,progress])===snapshot],
];
let passed=0;
for(const [name,ok] of tests){console.log(`${ok?'PASS':'FAIL'}: ${name}`);if(ok)passed++;}
console.log(`Resultado: ${passed}/${tests.length} testes aprovados.`);
if(passed!==tests.length)throw new Error('Falha nos testes da central de revisao.');
