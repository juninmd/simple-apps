import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Portfolio from './Portfolio';
import { addEtfToPortfolio, getPortfolio } from '../utils/portfolio';

const INDEX = { id: 'etf-ai', category: 'ai', name: 'AI Innovation Index', ticker: 'AIX', current_price: 4 };
const CONTRACT = {
  id: 7, feature_id: 2, feature_title: 'AI Code Review', type: 'call', status: 'active',
  strike_price: 4, current_price: 5.2, premium_paid: 0.5,
};

const serve = (routes) => {
  global.fetch = jest.fn((url) => Promise.resolve({ ok: true, json: async () => ({ data: routes[url] || [] }) }));
};
const show = () => render(<MemoryRouter><Portfolio /></MemoryRouter>);

describe('Portfolio positions', () => {
  beforeEach(() => localStorage.clear());

  test('an index investment is listed and counted in the total', async () => {
    serve({ '/api/etfs': [{ ...INDEX, current_price: 5 }] });
    addEtfToPortfolio(INDEX, 100); // 95 after the 5% fee, at $4 = 23.75 shares
    show();

    const row = (await screen.findByText('AI Innovation Index')).closest('tr');
    expect(within(row).getByText('23.75')).toBeInTheDocument();
    expect(within(row).getByText('$118.75')).toBeInTheDocument(); // 23.75 x $5
    expect(within(row).getByText('+23.75')).toBeInTheDocument();
    expect(within(row).getByRole('link')).toHaveAttribute('href', '/');
  });

  test('a second buy averages the cost instead of adding dollars as shares', () => {
    addEtfToPortfolio(INDEX, 100);
    addEtfToPortfolio({ ...INDEX, current_price: 2 }, 100);
    const [position] = getPortfolio();
    expect(position.shares).toBeCloseTo(23.75 + 47.5);
    expect(position.avgPrice * position.shares).toBeCloseTo(190);
  });

  test('an investment saved by the previous version shows up at its cost', async () => {
    serve({ '/api/etfs': [INDEX] });
    localStorage.setItem('my_portfolio', JSON.stringify([
      { id: 'etf-ai', title: 'AI Index Fund', ticker: 'AIX', shares: 100, avgPrice: 1, type: 'etf' },
    ]));
    show();
    const row = (await screen.findByText('AI Index Fund')).closest('tr');
    expect(within(row).getByText('$100.00')).toBeInTheDocument();
  });

  test('option contracts are listed even without any share', async () => {
    serve({ '/api/options/portfolio': [CONTRACT] });
    show();
    expect(await screen.findByText('AI Code Review')).toBeInTheDocument();
    expect(screen.queryByText(/No active options contracts/)).not.toBeInTheDocument();
  });
});
