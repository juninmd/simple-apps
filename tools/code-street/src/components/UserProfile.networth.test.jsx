import React from 'react';
import { act, render, screen } from '@testing-library/react';
import UserProfile from './UserProfile';
import { netWorthOf } from '../utils/positions';

jest.mock('canvas-confetti', () => jest.fn());

const FEATURES = [{ id: 1, current_price: 8 }, { id: 2, current_price: 6 }];
const LONG = { id: 1, shares: 100, avgPrice: 5, type: 'long' };
const SHORT = { id: 2, shares: 50, avgPrice: 7, type: 'short' };

describe('profile net worth', () => {
  beforeEach(() => localStorage.clear());

  test('values positions at the market price, like the portfolio page does', async () => {
    localStorage.setItem('cash_balance', '1000.00');
    localStorage.setItem('my_portfolio', JSON.stringify([LONG, SHORT]));
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => ({ data: FEATURES }) }));
    await act(async () => { render(<UserProfile />); });
    // 1000 + 100 x $8 + 50 x (2 x $7 - $6)
    expect(screen.getByText('Net Worth').nextSibling).toHaveTextContent('$2,200.00');
  });

  test('a position without a known price counts at cost', () => {
    expect(netWorthOf(1000, [LONG, SHORT], [])).toBe(1000 + 500 + 350);
  });

  test('the subtitle follows the level instead of always saying 1', async () => {
    localStorage.setItem('user_xp', '400');
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => ({ data: [] }) }));
    await act(async () => { render(<UserProfile />); });
    expect(screen.getByText('Level 3 Investor')).toBeInTheDocument();
  });
});
