
import { evaluateSpeech } from '../src/services/speaking';

const tests = [
  {
    name: 'Frase exata',
    expected: 'Hello',
    transcript: 'Hello',
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Maiúsculas e pontuação',
    expected: 'Good morning',
    transcript: 'GOOD MORNING!',
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Espaços adicionais',
    expected: 'Thank you',
    transcript: '  thank    you  ',
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Contração',
    expected: 'I am happy',
    transcript: "I'm happy",
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Apóstrofo curvo',
    expected: 'I am happy',
    transcript: 'I’m happy',
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Substituição de palavra',
    expected: 'I study English every day',
    transcript: 'I study Spanish every day',
    similarity: 80,
    status: 'almost',
  },
  {
    name: 'Palavra ausente',
    expected: 'I study English every day',
    transcript: 'I study English day',
    similarity: 80,
    status: 'almost',
  },
  {
    name: 'Palavra adicional',
    expected: 'Good morning',
    transcript: 'Good morning teacher',
    similarity: 67,
    status: 'incorrect',
  },
  {
    name: 'Frase incorreta',
    expected: 'Good morning',
    transcript: 'Good night',
    similarity: 50,
    status: 'incorrect',
  },
  {
    name: 'Ausência de fala',
    expected: 'Hello',
    transcript: '',
    similarity: 0,
    status: 'no-speech',
  },
  {
    name: 'Contração negativa',
    expected: 'I do not know',
    transcript: "I don't know",
    similarity: 100,
    status: 'correct',
  },
  {
    name: 'Frase completamente diferente',
    expected: 'Hello',
    transcript: 'Goodbye',
    similarity: 0,
    status: 'incorrect',
  },
];

let passed = 0;

for (const test of tests) {
  const result = evaluateSpeech(
    test.expected,
    test.transcript,
  );

  const success =
    result.similarity === test.similarity &&
    result.status === test.status &&
    result.isCorrect ===
      (test.status === 'correct');

  if (success) {
    passed++;
    console.log(`PASS: ${test.name}`);
  } else {
    console.error(`FAIL: ${test.name}`);
    console.error(result);
  }
}

console.log(
  `\nResultado: ${passed}/${tests.length} testes aprovados.`,
);

if (passed !== tests.length) {
  throw new Error(
    'Existem testes de Speaking com falha.',
  );
}
