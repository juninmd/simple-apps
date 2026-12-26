import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import EventsScreen from '../src/screens/EventsScreen';
import { EventProvider } from '../src/context/EventContext';
import { HazardProvider } from '../src/context/HazardContext';
import { ReputationProvider } from '../src/context/ReputationContext';
import { TurfProvider } from '../src/context/TurfContext';

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({ navigate: jest.fn() }),
}));

jest.mock('../src/hooks/useWeather', () => ({
    useWeather: () => ({ condition: 'clear', isRaining: false, isFoggy: false }),
}));

describe('EventsScreen', () => {
    it('shows the high hype badge after boosting an event to 100 hype', async () => {
        const { getAllByText, getByText } = await render(
            <TurfProvider>
                <ReputationProvider>
                    <EventProvider>
                        <HazardProvider>
                            <EventsScreen />
                        </HazardProvider>
                    </EventProvider>
                </ReputationProvider>
            </TurfProvider>,
        );

        const boost = getAllByText('🔥 BOOST')[0];
        for (let i = 0; i < 10; i += 1) {
            await fireEvent.press(boost);
        }

        expect(getByText('🔥 HIGH HYPE')).toBeTruthy();
    });
});
