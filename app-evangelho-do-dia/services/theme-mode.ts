/** "system" follows the phone or browser until the reader picks a theme. */
export type ThemeMode = 'system' | 'light' | 'dark';

export const THEME_MODE_LABELS: Record<ThemeMode, string> = {
  system: 'Tema automático: acompanha o aparelho',
  light: 'Tema claro',
  dark: 'Tema escuro',
};

export const isThemeMode = (value: unknown): value is ThemeMode =>
  value === 'system' || value === 'light' || value === 'dark';

export const resolveIsDark = (mode: ThemeMode, systemIsDark: boolean): boolean =>
  mode === 'system' ? systemIsDark : mode === 'dark';

/**
 * Next mode for the header button. Leaving "system" goes to the opposite of what is on screen,
 * so the first tap always changes something.
 */
export const nextThemeMode = (mode: ThemeMode, systemIsDark: boolean): ThemeMode => {
  const opposite: ThemeMode = systemIsDark ? 'light' : 'dark';
  const same: ThemeMode = systemIsDark ? 'dark' : 'light';
  if (mode === 'system') return opposite;
  return mode === opposite ? same : 'system';
};
