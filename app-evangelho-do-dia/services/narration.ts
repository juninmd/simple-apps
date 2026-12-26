export interface SpeechEngine {
  speak(
    text: string,
    options: { rate: number; onStart: () => void; onDone: () => void; onError: (error: unknown) => void }
  ): void;
  stop(): Promise<void>;
}

export interface NarrationState {
  status: 'idle' | 'playing' | 'paused';
  /** 1-based part being read, for "Trecho 2 de 9". */
  part: number;
  total: number;
}

export const IDLE_NARRATION: NarrationState = { status: 'idle', part: 0, total: 0 };

// Short enough for browser voices that cut an utterance after about 15 s, even at 0.8x.
const MAX_PART_LENGTH = 160;

const splitLongSentence = (sentence: string, limit: number): string[] => {
  const parts: string[] = [];
  let rest = sentence;
  while (rest.length > limit) {
    const head = rest.slice(0, limit + 1);
    const cut = Math.max(head.lastIndexOf(', '), head.lastIndexOf('; '), head.lastIndexOf(': '));
    const end = cut > 0 ? cut + 1 : head.lastIndexOf(' ') > 0 ? head.lastIndexOf(' ') : limit;
    parts.push(rest.slice(0, end).trim());
    rest = rest.slice(end).trim();
  }
  return rest ? [...parts, rest] : parts;
};

/** Splits a text into parts that end at a sentence, a comma or, at worst, a word. */
export const splitNarration = (text: string, limit = MAX_PART_LENGTH): string[] => {
  const parts: string[] = [];
  for (const line of text.split(/\n+/)) {
    let current = '';
    const sentences = line.trim().match(/[^.!?…]+[.!?…]*["”»']*/g) ?? [];
    for (const piece of sentences.flatMap((s) => splitLongSentence(s.trim(), limit))) {
      if (current && current.length + piece.length + 1 > limit) {
        parts.push(current);
        current = piece;
      } else {
        current = current ? `${current} ${piece}` : piece;
      }
    }
    if (current) parts.push(current);
  }
  return parts;
};

/**
 * Reads the parts in order and remembers where it is, so a pause or a new speed goes on from the
 * current part. Every part is queued at once: the narration does not depend on the app between them.
 */
export const createNarrator = (
  engine: SpeechEngine,
  onChange: (state: NarrationState) => void,
  onError: (error: unknown) => void
) => {
  let parts: string[] = [];
  let index = 0;
  let rate = 1;
  let status: NarrationState['status'] = 'idle';
  // Stopping makes engines fire late events of the parts already queued; only the last run counts.
  let run = 0;

  const emit = () =>
    onChange(status === 'idle' ? IDLE_NARRATION : { status, part: index + 1, total: parts.length });

  const halt = async (next: 'idle' | 'paused') => {
    run++;
    status = next;
    if (next === 'idle') index = 0;
    emit();
    await engine.stop();
  };

  const speakFromCurrent = async () => {
    const thisRun = ++run;
    status = 'playing';
    emit();
    try {
      await engine.stop();
      if (thisRun !== run) return;
      const from = index;
      parts.slice(from).forEach((text, i) => {
        const partIndex = from + i;
        engine.speak(text, {
          rate,
          onStart: () => {
            if (thisRun !== run) return;
            index = partIndex;
            emit();
          },
          onDone: () => {
            if (thisRun === run && partIndex === parts.length - 1) void halt('idle');
          },
          onError: (error) => {
            if (thisRun !== run) return;
            void halt('idle');
            onError(error);
          },
        });
      });
    } catch (error) {
      if (thisRun !== run) return;
      status = 'idle';
      index = 0;
      emit();
      onError(error);
    }
  };

  return {
    start(text: string, newRate: number) {
      parts = splitNarration(text);
      index = 0;
      rate = newRate;
      return speakFromCurrent();
    },
    pause: () => halt('paused'),
    resume: () => speakFromCurrent(),
    stop: () => halt('idle'),
    async setRate(newRate: number) {
      rate = newRate;
      if (status === 'playing') await speakFromCurrent();
    },
  };
};
