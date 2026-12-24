export type Mode = 'focus' | 'break';

export const PHASE_SECONDS: Record<Mode, number> = { focus: 25 * 60, break: 5 * 60 };

export interface TimerState {
  mode: Mode;
  /** Seconds left when the clock was last read. */
  remaining: number;
  /** Wall-clock moment (ms) the phase ends, or null while stopped. */
  endAt: number | null;
}

export const stoppedAt = (mode: Mode): TimerState => ({ mode, remaining: PHASE_SECONDS[mode], endAt: null });

/**
 * Reads the timer at `now`. The end of a phase is a moment in time, not a count of ticks, so the
 * minutes the phone spent locked or in another app are counted. When a phase ends, the next one
 * waits for the user to start it.
 */
export function readTimer(state: TimerState, now: number): TimerState {
  if (state.endAt === null) return state;
  const remaining = Math.ceil((state.endAt - now) / 1000);
  if (remaining <= 0) return stoppedAt(state.mode === 'focus' ? 'break' : 'focus');
  return remaining === state.remaining ? state : { ...state, remaining };
}

export function toggleTimer(state: TimerState, now: number): TimerState {
  if (state.endAt === null) return { ...state, endAt: now + state.remaining * 1000 };
  return { ...readTimer(state, now), endAt: null };
}
