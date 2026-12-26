import * as Speech from 'expo-speech';
import { createNarrator, NarrationState, SpeechEngine } from './narration';

const engine: SpeechEngine = {
  speak: (text, options) => Speech.speak(text, { language: 'pt-BR', pitch: 1.0, ...options }),
  stop: async () => {
    try {
      await Speech.stop();
    } catch (e) {
      console.warn('Erro ao interromper áudio:', e);
    }
  },
};

export const SpeechService = {
  createNarrator(onChange: (state: NarrationState) => void, onError: (error: unknown) => void) {
    const narrator = createNarrator(engine, onChange, onError);
    return {
      ...narrator,
      startGospel: (text: string, reference: string, rate: number) =>
        narrator.start(`Evangelho segundo ${reference}.\n${text}\nPalavra da Salvação. Glória a vós, Senhor.`, rate),
    };
  },
};
