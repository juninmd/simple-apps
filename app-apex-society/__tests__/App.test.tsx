import React from 'react';
import { render, waitFor } from '@testing-library/react-native';

import App from '../App';

// Mock the navigator to isolate App component
jest.mock('../src/navigation/AppNavigator', () => {
    const { View } = require('react-native');
    const MockAppNavigator = () => <View testID="app-navigator" />;
    MockAppNavigator.displayName = 'MockAppNavigator';
    return MockAppNavigator;
});

describe('<App />', () => {
    it('renders correctly', async () => {
        const { getByTestId } = await render(<App />);
        await waitFor(() => {
            expect(getByTestId('app-navigator')).toBeDefined();
        });
    });

    it('waits for the fonts, but still opens when they fail to load', async () => {
        const useFonts = jest.spyOn(jest.requireMock('@expo-google-fonts/oswald'), 'useFonts');
        useFonts.mockReturnValue([false, null]);
        const { queryByTestId, rerender } = await render(<App />);
        expect(queryByTestId('app-navigator')).toBeNull();

        useFonts.mockReturnValue([false, new Error('404')]);
        await rerender(<App />);
        expect(queryByTestId('app-navigator')).toBeTruthy();
        useFonts.mockRestore();
    });
});
