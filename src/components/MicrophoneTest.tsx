
import { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import {
  ExpoSpeechRecognitionModule,
  useSpeechRecognitionEvent,
} from 'expo-speech-recognition';

export default function MicrophoneTest() {
  const [recognizing, setRecognizing] = useState(false);
  const [starting, setStarting] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState(
    'Microfone aguardando'
  );

  useSpeechRecognitionEvent('start', () => {
    setStarting(false);
    setRecognizing(true);
    setStatus('Ouvindo... fale em inglês');
  });

  useSpeechRecognitionEvent('end', () => {
    setStarting(false);
    setRecognizing(false);
    setStatus('Reconhecimento encerrado');
  });

  useSpeechRecognitionEvent('result', (event) => {
    const result = event.results[0]?.transcript ?? '';

    setTranscript(result);
  });

  useSpeechRecognitionEvent('error', (event) => {
    setStarting(false);
    setRecognizing(false);
    setError(`${event.error}: ${event.message}`);
  });

  useSpeechRecognitionEvent('nomatch', () => {
    setError('Nenhuma fala reconhecida. Tente novamente.');
  });

  async function handleStart() {
    if (recognizing || starting) {
      return;
    }

    setStarting(true);
    setError('');
    setTranscript('');
    setStatus('Solicitando autorização...');

    try {
      const permission =
        await ExpoSpeechRecognitionModule.requestPermissionsAsync();

      if (!permission.granted) {
        setError('Permissão do microfone não concedida.');
        setStatus('Microfone não autorizado');
        setStarting(false);
        return;
      }

      setStatus('Iniciando reconhecimento...');

      ExpoSpeechRecognitionModule.start({
        lang: 'en-US',
        interimResults: true,
        continuous: false,
        maxAlternatives: 1,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : String(err)
      );
      setStarting(false);
      setStatus('Falha ao iniciar');
    }
  }

  function handleStop() {
    ExpoSpeechRecognitionModule.stop();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Teste do microfone</Text>

      <Text style={styles.description}>
        Pressione o botão e pronuncie a frase abaixo.
      </Text>

      <View style={styles.phraseCard}>
        <Text style={styles.phrase}>Good morning</Text>

        <Text style={styles.translation}>
          Bom dia
        </Text>
      </View>

      <Text style={styles.status}>{status}</Text>

      <Pressable
        disabled={starting}
        style={[
          styles.button,
          recognizing && styles.stopButton,
          starting && styles.disabledButton,
        ]}
        onPress={recognizing ? handleStop : handleStart}
      >
        <Text style={styles.buttonText}>
          {starting
            ? 'Iniciando...'
            : recognizing
              ? 'Parar reconhecimento'
              : 'Começar a falar'}
        </Text>
      </Pressable>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>
          Texto reconhecido:
        </Text>

        <Text style={styles.resultText}>
          {transcript || 'Aguardando sua voz...'}
        </Text>
      </View>

      {error !== '' && (
        <Text style={styles.error}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 70,
    backgroundColor: '#F4F7FB',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#14283F',
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 24,
  },

  phraseCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 24,
  },

  phrase: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#14283F',
  },

  translation: {
    fontSize: 18,
    color: '#64748B',
    marginTop: 8,
  },

  status: {
    fontSize: 16,
    color: '#16865D',
    textAlign: 'center',
    marginBottom: 16,
  },

  button: {
    backgroundColor: '#20A879',
    padding: 18,
    borderRadius: 13,
    alignItems: 'center',
    marginBottom: 24,
  },

  stopButton: {
    backgroundColor: '#DC2626',
  },

  disabledButton: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  resultCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 18,
  },

  resultLabel: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 12,
  },

  resultText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#14283F',
  },

  error: {
    color: '#DC2626',
    fontSize: 14,
    marginTop: 16,
  },
});
