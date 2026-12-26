import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import GeofencedCheckIn from '../src/components/GeofencedCheckIn';
import * as Location from 'expo-location';
import { Alert } from 'react-native';

import { ReputationProvider } from '../src/context/ReputationContext';
import { TurfProvider } from '../src/context/TurfContext';

// Mock useWeather
jest.mock('../src/hooks/useWeather', () => ({
    useWeather: () => ({
        isRaining: false, // Default for tests
    }),
}));

// Mock expo-location
jest.mock('expo-location', () => ({
    requestForegroundPermissionsAsync: jest.fn(),
    getCurrentPositionAsync: jest.fn(),
    Accuracy: { Balanced: 3 },
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

const renderWithProvider = (component: React.ReactElement) => {
    return render(
        <TurfProvider>
            <ReputationProvider>{component}</ReputationProvider>
        </TurfProvider>,
    );
};

describe('GeofencedCheckIn', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders null if no coordinates are provided', async () => {
        const { toJSON } = await renderWithProvider(<GeofencedCheckIn eventId="e1" />);
        expect(toJSON()).toBeNull();
    });

    it('renders button if coordinates are provided', async () => {
        const { getByText } = await renderWithProvider(
            <GeofencedCheckIn eventId="e1" eventLatitude={-23.5} eventLongitude={-46.6} />,
        );
        expect(getByText('GEOFENCED CHECK-IN')).toBeTruthy();
    });

    it('handles successful check-in', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        (Location.getCurrentPositionAsync as jest.Mock).mockResolvedValue({
            coords: { latitude: -23.5, longitude: -46.6 },
        });

        const { getByText } = await renderWithProvider(
            <GeofencedCheckIn eventId="e1" eventLatitude={-23.5} eventLongitude={-46.6} />,
        );

        await fireEvent.press(getByText('GEOFENCED CHECK-IN'));

        await waitFor(() => {
            expect(getByText('CHECKED IN')).toBeTruthy();
            expect(Alert.alert).toHaveBeenCalledWith(
                'CHECK-IN SUCESSO',
                'Você ganhou 50 REP por comparecer!',
            );
        });
    });

    it('handles out of range check-in', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        // Far away coordinates
        (Location.getCurrentPositionAsync as jest.Mock).mockResolvedValue({
            coords: { latitude: 0, longitude: 0 },
        });

        const { getByText } = await renderWithProvider(
            <GeofencedCheckIn eventId="e1" eventLatitude={-23.5} eventLongitude={-46.6} />,
        );

        await fireEvent.press(getByText('GEOFENCED CHECK-IN'));

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith(
                'Fora de Alcance',
                expect.stringContaining('km do evento. O limite é'),
            );
        });
    });

    it('pays the reputation only once per event, even after the card remounts', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        (Location.getCurrentPositionAsync as jest.Mock).mockResolvedValue({
            coords: { latitude: -23.5, longitude: -46.6 },
        });

        const Harness = ({ show }: { show: boolean }) => (
            <TurfProvider>
                <ReputationProvider>
                    {show ? (
                        <GeofencedCheckIn
                            eventId="e1"
                            eventLatitude={-23.5}
                            eventLongitude={-46.6}
                        />
                    ) : null}
                </ReputationProvider>
            </TurfProvider>
        );
        const { getByText, rerender } = await render(<Harness show />);

        await fireEvent.press(getByText('GEOFENCED CHECK-IN'));
        await waitFor(() => expect(getByText('CHECKED IN')).toBeTruthy());
        expect(Alert.alert).toHaveBeenCalledTimes(1);

        // Remounting the card inside the same provider must keep it checked in.
        await rerender(<Harness show={false} />);
        await rerender(<Harness show />);
        expect(getByText('CHECKED IN')).toBeTruthy();
        expect(Alert.alert).toHaveBeenCalledTimes(1);
    });

    it('treats a 0 coordinate as a valid location, not as missing', async () => {
        const { getByText } = await renderWithProvider(
            <GeofencedCheckIn eventId="e0" eventLatitude={0} eventLongitude={0} />,
        );
        expect(getByText('GEOFENCED CHECK-IN')).toBeTruthy();
    });
});
