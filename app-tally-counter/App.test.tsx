import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import App from './App';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('App', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
  });

  it('renders correctly and loads data', async () => {
    const { findByText, getByText } = await render(<App />);
    await findByText('Tally Counter 🔢');
    expect(getByText('0')).toBeTruthy();
  });

  it('increments counter', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const incrementBtn = getByLabelText('Increment count');
    await fireEvent.press(incrementBtn);

    expect(getByText('1')).toBeTruthy();
  });

  it('decrements counter', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    // Increment first
    const incrementBtn = getByLabelText('Increment count');
    await fireEvent.press(incrementBtn);
    expect(getByText('1')).toBeTruthy();

    const decrementBtn = getByLabelText('Decrement count');
    await fireEvent.press(decrementBtn);
    expect(getByText('0')).toBeTruthy();
  });

  it('adds a new counter', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const addBtn = getByLabelText('Add new counter');
    await fireEvent.press(addBtn);

    expect(getByText('Counter 2')).toBeTruthy();
    // It should switch to new counter which starts at 0
    expect(getByText('0')).toBeTruthy();
  });

  it('edits counter name', async () => {
    const { findByText, getByDisplayValue, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const nameInput = getByLabelText('Counter Name');
    await fireEvent.changeText(nameInput, 'New Name');

    expect(getByDisplayValue('New Name')).toBeTruthy();
  });

  it('switches counters', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const addBtn = getByLabelText('Add new counter');
    await fireEvent.press(addBtn); // Now on Counter 2

    const tab1 = getByLabelText('Switch to Default');
    await fireEvent.press(tab1);

    // Default counter name should be visible in input
    const nameInput = getByLabelText('Counter Name');
    expect(nameInput.props.value).toBe('Default');
  });

  it('saves data to AsyncStorage', async () => {
    const { findByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const incrementBtn = getByLabelText('Increment count');
    await fireEvent.press(incrementBtn);

    await waitFor(() => {
      expect(AsyncStorage.setItem).toHaveBeenCalled();
    });

    const expectedData = JSON.stringify([{ id: 1, name: 'Default', count: 1 }]);
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('counters_data', expectedData);
  });

  it('loads persisted data', async () => {
    const savedData = JSON.stringify([{ id: 1, name: 'Saved Counter', count: 5 }]);
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(savedData);

    const { findByDisplayValue, getByText } = await render(<App />);

    await findByDisplayValue('Saved Counter');
    expect(getByText('5')).toBeTruthy();
  });

  it('handles load error', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Load failed'));

    const { findByText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    expect(consoleSpy).toHaveBeenCalledWith('Failed to load counters', expect.any(Error));
    consoleSpy.mockRestore();
  });

  it('handles save error', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { findByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    (AsyncStorage.setItem as jest.Mock).mockRejectedValue(new Error('Save failed'));

    const incrementBtn = getByLabelText('Increment count');
    await fireEvent.press(incrementBtn);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Failed to save counters', expect.any(Error));
    });
    consoleSpy.mockRestore();
  });

  it('adds distinct counters when two presses land before a re-render', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const addBtn = getByLabelText('Add new counter');
    await act(async () => {
      await Promise.all([fireEvent.press(addBtn), fireEvent.press(addBtn)]);
    });

    expect(getByText('Counter 2')).toBeTruthy();
    expect(getByText('Counter 3')).toBeTruthy();
  });

  it('counts every tap when two land before a re-render', async () => {
    const { findByText, getByText, getByLabelText } = await render(<App />);
    await findByText('Tally Counter 🔢');

    const incrementBtn = getByLabelText('Increment count');
    await act(async () => {
      // Both presses start inside the same act scope, before React re-renders.
      await Promise.all([fireEvent.press(incrementBtn), fireEvent.press(incrementBtn)]);
    });

    expect(getByText('2')).toBeTruthy();
  });

  it('keeps counting when the saved counters no longer include id 1', async () => {
    const savedData = JSON.stringify([{ id: 3, name: 'Laps', count: 7 }]);
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(savedData);
    const { findByDisplayValue, getByText, getByLabelText } = await render(<App />);
    await findByDisplayValue('Laps');

    await fireEvent.press(getByLabelText('Increment count'));

    expect(getByText('8')).toBeTruthy();
  });

  it('falls back to the default counter when storage holds something else', async () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue('{"not":"a list"}');
    const { findByDisplayValue, getByText } = await render(<App />);

    await findByDisplayValue('Default');
    expect(getByText('0')).toBeTruthy();
    consoleSpy.mockRestore();
  });
});
