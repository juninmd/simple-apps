import React from 'react';
import { render } from '@testing-library/react-native';
import { Animated } from 'react-native';
import RouletteWheel from '../RouletteWheel';

describe('RouletteWheel', () => {
  it('renders correctly', async () => {
    const spinValue = new Animated.Value(0);
    const tree = (await render(<RouletteWheel spinValue={spinValue} />)).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
