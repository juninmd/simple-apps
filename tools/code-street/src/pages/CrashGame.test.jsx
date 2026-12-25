import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import CrashGame from './CrashGame';

jest.mock('canvas-confetti', () => jest.fn());

// Multiplier curve used by the page: 1.0024 ^ (elapsed / 20)
const msToReach = (multiplier) => (Math.log(multiplier) / Math.log(1.0024)) * 20;

describe('CrashGame', () => {
  let frame;
  const step = (time) => act(() => { const cb = frame; frame = null; cb(time); });
  const draw = (crashPoint) => jest.spyOn(Math, 'random').mockReturnValue(1 - 1 / crashPoint);
  const bet = (amount) => {
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: String(amount) } });
    fireEvent.submit(screen.getByRole('spinbutton').closest('form'));
  };

  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('cash_balance', '100.00');
    frame = null;
    window.requestAnimationFrame = (cb) => { frame = cb; return 1; };
    window.cancelAnimationFrame = () => {};
    jest.spyOn(performance, 'now').mockReturnValue(0);
  });
  afterEach(() => jest.restoreAllMocks());

  test('the first round runs until its own crash point, so it can be cashed out', () => {
    draw(3);
    render(<CrashGame />);
    bet(10);
    step(msToReach(2));

    fireEvent.click(screen.getByRole('button', { name: /cash out/i }));
    expect(Number(localStorage.getItem('cash_balance'))).toBeCloseTo(110, 1); // 100 - 10 + 10 * 2.00
  });

  test('a round uses the point drawn for it, not the one from the previous round', () => {
    draw(3);
    render(<CrashGame />);
    bet(10);
    step(msToReach(3.5));
    expect(screen.getAllByText('3.00x').length).toBeGreaterThan(0);

    draw(1.5);
    fireEvent.submit(screen.getByRole('spinbutton').closest('form'));
    step(msToReach(1.6));
    expect(screen.getAllByText('1.50x').length).toBeGreaterThan(0);
    expect(localStorage.getItem('cash_balance')).toBe('80.00');
  });
});
