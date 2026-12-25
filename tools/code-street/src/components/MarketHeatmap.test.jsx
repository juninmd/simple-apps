import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MarketHeatmap from './MarketHeatmap';

const feature = (id, pledged_amount, extra = {}) => ({ id, title: `Feature ${id}`, ticker: `F${id}`, votes: 1, pledged_amount, status: 'pending', ...extra });
const show = (features) => render(<MemoryRouter><MarketHeatmap features={features} /></MemoryRouter>);
const share = (el, side) => Number(el.style[side].match(/calc\(([\d.]+)%/)[1]) / 100;

describe('MarketHeatmap', () => {
  test('the tiles cover the whole map, sized by pledges', () => {
    show([feature(1, 6000), feature(2, 3000), feature(3, 1000)]);
    const areas = screen.getAllByRole('button').map((tile) => share(tile, 'width') * share(tile, 'height'));
    expect(areas.reduce((sum, a) => sum + a, 0)).toBeCloseTo(1);
    expect(areas[0]).toBeCloseTo(0.6);
    expect(areas[2]).toBeCloseTo(0.1);
  });

  test('a feature without pledges keeps a visible tile', () => {
    show([feature(1, 6000), feature(2, 0)]);
    const tile = screen.getByRole('button', { name: /feature 2/i });
    expect(share(tile, 'width') * share(tile, 'height')).toBeGreaterThan(0.015);
  });

  test('closed features are left out and an empty market draws no map', () => {
    show([feature(1, 10, { status: 'completed' }), feature(2, 10, { status: 'rejected' })]);
    expect(screen.queryByText('Live Market Map')).not.toBeInTheDocument();
  });
});
