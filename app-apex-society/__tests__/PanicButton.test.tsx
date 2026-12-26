import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import * as Location from 'expo-location';
import PanicButton from '../src/components/PanicButton';

const mockAddHazard = jest.fn();
const mockShowAlert = jest.fn();
const mockTriggerEBS = jest.fn();

jest.mock('expo-location', () => ({
    requestForegroundPermissionsAsync: jest.fn(),
    getCurrentPositionAsync: jest.fn(),
}));

jest.mock('../src/context/HazardContext', () => ({
    useHazards: () => ({ addHazard: mockAddHazard }),
}));

jest.mock('../src/context/UIContext', () => ({
    useUI: () => ({ showAlert: mockShowAlert }),
}));

jest.mock('../src/context/ConvoyContext', () => ({
    useConvoy: () => ({ isConvoyActive: true, triggerEBS: mockTriggerEBS }),
}));

const SUCCESS_TEXT = 'POLÍCIA REPORTADA';

describe('PanicButton', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('does not claim a police report when location permission is denied', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'denied',
        });

        const { getByText } = await render(<PanicButton />);
        await fireEvent.press(getByText('SOS BLITZ'));

        await waitFor(() => expect(mockShowAlert).toHaveBeenCalledTimes(1));
        expect(mockAddHazard).not.toHaveBeenCalled();
        expect(mockTriggerEBS).not.toHaveBeenCalled();
        expect(mockShowAlert.mock.calls[0][0]).not.toContain(SUCCESS_TEXT);
    });

    it('does not claim a police report when reading the position fails', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        (Location.getCurrentPositionAsync as jest.Mock).mockRejectedValue(new Error('timeout'));

        const { getByText } = await render(<PanicButton />);
        await fireEvent.press(getByText('SOS BLITZ'));

        await waitFor(() => expect(mockShowAlert).toHaveBeenCalledTimes(1));
        expect(mockAddHazard).not.toHaveBeenCalled();
        expect(mockShowAlert.mock.calls[0][0]).not.toContain(SUCCESS_TEXT);
    });

    it('reports the blitz and shows success when location is available', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        (Location.getCurrentPositionAsync as jest.Mock).mockResolvedValue({
            coords: { latitude: -23.5, longitude: -46.6 },
        });

        const { getByText } = await render(<PanicButton />);
        await fireEvent.press(getByText('SOS BLITZ'));

        await waitFor(() => expect(mockAddHazard).toHaveBeenCalledTimes(1));
        expect(mockShowAlert).toHaveBeenCalledWith('ALERTA: POLÍCIA REPORTADA!');
    });
});
