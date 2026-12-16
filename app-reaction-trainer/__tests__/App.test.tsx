import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import App from '../App';

jest.useFakeTimers();

describe('<App />', () => {
  it('renders correctly', async () => {
    const { getByText } = await render(<App />);
    expect(getByText('Reaction Trainer ⚡')).toBeTruthy();
    expect(getByText('Tap to Start')).toBeTruthy();
  });

  it('starts the game on tap', async () => {
    const { getByText } = await render(<App />);
    await fireEvent.press(getByText('Tap to Start'));
    expect(getByText('Wait for Green...')).toBeTruthy();
  });

  it('handles early tap correctly', async () => {
    const { getByText, queryByText } = await render(<App />);

    // Start game
    await fireEvent.press(getByText('Tap to Start'));
    expect(getByText('Wait for Green...')).toBeTruthy();

    // Tap early
    await fireEvent.press(getByText('Wait for Green...'));
    expect(getByText('Too early! Tap to restart.')).toBeTruthy();

    // Fast-forward time to ensure no hidden timer triggers "TAP NOW!"
    await act(() => {
      jest.runAllTimers();
    });

    // Should still show early message, not "TAP NOW!"
    expect(getByText('Too early! Tap to restart.')).toBeTruthy();
    expect(queryByText('TAP NOW!')).toBeNull();
  });

  it('measures reaction time correctly', async () => {
    const { getByText, queryByText } = await render(<App />);

    // Start game
    await fireEvent.press(getByText('Tap to Start'));

    // Fast-forward to green
    await act(() => {
      jest.runAllTimers();
    });

    expect(getByText('TAP NOW!')).toBeTruthy();

    // Tap immediately
    await fireEvent.press(getByText('TAP NOW!'));

    // Should show result
    expect(queryByText(/ms$/)).toBeTruthy();
  });
});
