import React from 'react';
import { render, fireEvent, screen, act } from '@testing-library/react-native';
import App from './App';

// RNTL v14 (test-renderer) no longer exposes composite components, so record
// the props GameControls receives to call its onSpin callback directly.
const mockGameControlsRender = jest.fn();
jest.mock('./src/components/GameControls', () => {
  const Actual = jest.requireActual('./src/components/GameControls').default;
  return {
    __esModule: true,
    default: (props: { onSpin: () => void; disabled: boolean }) => {
      mockGameControlsRender(props);
      return Actual(props);
    },
  };
});
const latestOnSpin = (): (() => void) => mockGameControlsRender.mock.calls.at(-1)[0].onSpin;

describe('App', () => {
  it('renders correctly', async () => {
    const tree = (await render(<App />)).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('has a title and a spin button', async () => {
    await render(<App />);
    expect(screen.getByText('Decision Roulette 🎯')).toBeTruthy();
    expect(screen.getByText('SPIN')).toBeTruthy();
  });

  it('changes text when spinning', async () => {
    jest.useFakeTimers({ legacyFakeTimers: true });
    const { unmount } = await render(<App />);
    const button = screen.getByText('SPIN');

    await fireEvent.press(button);
    expect(screen.getByText('...')).toBeTruthy();

    // Fast-forward timers to complete the animation
    await act(() => {
      jest.runAllTimers();
    });

    await unmount();
    jest.useRealTimers();
  });

  it('does not start spin if already spinning', async () => {
    jest.useFakeTimers({ legacyFakeTimers: true });
    await render(<App />);

    await act(() => {
      latestOnSpin()();
    });

    await act(() => {
      latestOnSpin()();
    });

    // The text should remain '...' because the second call to onSpin is ignored
    expect(screen.getByText('...')).toBeTruthy();
  });
});
