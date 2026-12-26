import test from 'node:test';
import assert from 'node:assert/strict';

import { filterFavorites, normalizeSearchText } from '../services/favorites-filter.ts';

const favorites = [
  {
    id: 'gospel-2026-12-25',
    date: '2026-12-25',
    formattedDate: 'Sexta-feira, 25 de dezembro de 2026',
    title: 'Natal do Senhor',
    reference: 'São Lucas 2, 1-14',
    keyVerse: 'Hoje nasceu para vós o Salvador, que é Cristo, o Senhor.',
    snippet: 'Naquele tempo, saiu um decreto de César Augusto...',
    savedAt: '2026-12-24T10:00:00.000Z',
  },
  {
    id: 'gospel-2026-09-03',
    date: '2026-09-03',
    formattedDate: 'Quinta-feira, 3 de setembro de 2026',
    title: 'As Bem-Aventuranças do Reino',
    reference: 'São Mateus 5, 1-12',
    keyVerse: 'Alegrai-vos e exultai, porque será grande a vossa recompensa nos céus.',
    snippet: 'Naquele tempo, vendo Jesus as multidões, subiu ao monte...',
    savedAt: '2026-12-24T09:00:00.000Z',
  },
  {
    id: 'gospel-2026-08-20',
    date: '2026-08-20',
    formattedDate: 'Quinta-feira, 20 de agosto de 2026',
    title: 'Permanecei no Meu Amor',
    reference: 'São João 15, 9-17',
    keyVerse: 'Como o Pai me amou, assim também eu vos amei.',
    snippet: 'Naquele tempo, disse Jesus aos seus discípulos...',
    savedAt: '2026-12-24T08:00:00.000Z',
  },
];

const ids = (items) => items.map((item) => item.id);

test('normalizeSearchText ignores case, accents and extra spaces', () => {
  assert.equal(normalizeSearchText('  São   JOÃO  '), 'sao joao');
  assert.equal(normalizeSearchText('Bem-Aventuranças'), 'bem-aventurancas');
  assert.equal(normalizeSearchText(undefined), '');
});

test('empty or whitespace-only query keeps every favorite in order', () => {
  assert.deepEqual(ids(filterFavorites(favorites, '')), ids(favorites));
  assert.deepEqual(ids(filterFavorites(favorites, '   ')), ids(favorites));
});

test('matches titles, references and verses without accents or case', () => {
  assert.deepEqual(ids(filterFavorites(favorites, 'natal')), ['gospel-2026-12-25']);
  assert.deepEqual(ids(filterFavorites(favorites, 'JOAO')), ['gospel-2026-08-20']);
  assert.deepEqual(ids(filterFavorites(favorites, 'bem aventurancas')), ['gospel-2026-09-03']);
  assert.deepEqual(ids(filterFavorites(favorites, 'salvador')), ['gospel-2026-12-25']);
  assert.deepEqual(ids(filterFavorites(favorites, 'ceus')), ['gospel-2026-09-03']);
  assert.deepEqual(ids(filterFavorites(favorites, 'lucas 2')), ['gospel-2026-12-25']);
  assert.deepEqual(ids(filterFavorites(favorites, '25 de dezembro')), ['gospel-2026-12-25']);
  assert.deepEqual(ids(filterFavorites(favorites, '2026-08')), ['gospel-2026-08-20']);
});

test('every term must match, even across different fields', () => {
  assert.deepEqual(ids(filterFavorites(favorites, 'natal lucas')), ['gospel-2026-12-25']);
  assert.deepEqual(ids(filterFavorites(favorites, 'natal mateus')), []);
  assert.deepEqual(ids(filterFavorites(favorites, 'jesus monte')), ['gospel-2026-09-03']);
});

test('returns no matches for unknown terms and tolerates missing fields', () => {
  assert.deepEqual(filterFavorites(favorites, 'inexistente'), []);
  const sparse = [{ id: 'x', title: 'Só título' }];
  assert.deepEqual(ids(filterFavorites(sparse, 'titulo')), ['x']);
  assert.deepEqual(filterFavorites(sparse, 'sao joao'), []);
});
