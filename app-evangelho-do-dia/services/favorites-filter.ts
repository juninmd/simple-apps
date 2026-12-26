import type { FavoriteItem } from '../types/gospel';

/** Lowercases and strips diacritics so "joao" also finds "João". */
export function normalizeSearchText(value: string): string {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

const searchableText = (item: FavoriteItem): string =>
  normalizeSearchText(
    [item.title, item.reference, item.keyVerse, item.snippet, item.formattedDate, item.date].join(' ')
  );

/** Every whitespace-separated term must appear in at least one field of the favorite. */
export function filterFavorites(favorites: FavoriteItem[], query: string): FavoriteItem[] {
  const terms = normalizeSearchText(query).split(' ').filter(Boolean);
  if (terms.length === 0) return favorites;

  return favorites.filter((item) => {
    const haystack = searchableText(item);
    return terms.every((term) => haystack.includes(term));
  });
}
