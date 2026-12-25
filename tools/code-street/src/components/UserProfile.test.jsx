import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import UserProfile from './UserProfile';
import { getPortfolio } from '../utils/portfolio';

jest.mock('canvas-confetti', () => jest.fn());

const FEATURES = [{ id: 7, title: 'Dark Mode', current_price: 2.5 }];

describe('UserProfile auto-trader', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    localStorage.clear();
    localStorage.setItem('cash_balance', '14.00');
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => ({ data: FEATURES }) }));
  });
  afterEach(() => jest.useRealTimers());

  const runCycle = () => act(async () => { await jest.advanceTimersByTimeAsync(5000); });

  test('buys shares, pays for them and stops when the cash runs out', async () => {
    await act(async () => { render(<UserProfile />); });
    fireEvent.click(screen.getByRole('button', { name: /activate ai/i }));

    await runCycle();
    expect(getPortfolio()).toEqual([{ id: 7, shares: 4, avgPrice: 2.5, type: 'long' }]);
    expect(localStorage.getItem('cash_balance')).toBe('4');
    expect(screen.getByText('Trades Executed').nextSibling).toHaveTextContent('1');

    await runCycle();
    expect(screen.getByRole('button', { name: /activate ai/i })).toBeInTheDocument();
    expect(getPortfolio()[0].shares).toBe(4);
  });

  test('the profit is what the bought shares gained at the current price, not a random number', async () => {
    localStorage.setItem('cash_balance', '100.00');
    let price = 2.5;
    global.fetch = jest.fn(() => Promise.resolve({ ok: true, json: async () => ({ data: [{ ...FEATURES[0], current_price: price }] }) }));
    const profit = () => screen.getByText('Open Profit').nextSibling;
    await act(async () => { render(<UserProfile />); });
    fireEvent.click(screen.getByRole('button', { name: /activate ai/i }));

    await runCycle();
    expect(profit()).toHaveTextContent('$0.00'); // just bought: nothing gained yet
    price = 5;
    await runCycle();
    expect(profit()).toHaveTextContent('$10.00'); // the first 4 shares went from $2.50 to $5
    price = 2;
    await runCycle();
    expect(profit()).toHaveTextContent('-$8.00'); // 4 x -0.50, 2 x -3, 5 x 0
  });
});
