import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import GameControls from '../GameControls';

describe('GameControls', () => {
  it('renders correctly', async () => {
    const tree = (await render(<GameControls onSpin={() => {}} disabled={false} />)).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('calls onSpin when pressed', async () => {
    const onSpinMock = jest.fn();
    await render(<GameControls onSpin={onSpinMock} disabled={false} />);
    const button = screen.getByText('SPIN');
    await fireEvent.press(button);
    expect(onSpinMock).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', async () => {
    const onSpinMock = jest.fn();
    await render(<GameControls onSpin={onSpinMock} disabled={true} />);
    const button = screen.getByText('SPIN');
    await fireEvent.press(button);
    expect(onSpinMock).not.toHaveBeenCalled();
  });
});
