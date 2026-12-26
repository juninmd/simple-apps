import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import * as Location from 'expo-location';
import ReportHazardButton from '../src/components/ReportHazardButton';

const mockAddHazard = jest.fn();
const mockShowAlert = jest.fn();
const mockAddScoutScore = jest.fn();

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
    useConvoy: () => ({ isConvoyActive: false, triggerEBS: jest.fn() }),
}));

jest.mock('../src/context/ReputationContext', () => ({
    useReputation: () => ({ addScoutScore: mockAddScoutScore }),
}));

describe('ReportHazardButton', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('does not announce a report when location permission is denied', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'denied',
        });

        const { getByText } = await render(<ReportHazardButton type="radar" />);
        await fireEvent.press(getByText('REPORTAR RADAR'));

        await waitFor(() => expect(mockShowAlert).toHaveBeenCalledTimes(1));
        expect(mockAddHazard).not.toHaveBeenCalled();
        expect(mockAddScoutScore).not.toHaveBeenCalled();
        expect(mockShowAlert.mock.calls[0][0]).not.toMatch(/Reportado/);
    });

    it('does not announce a report when reading the position fails', async () => {
        (Location.requestForegroundPermissionsAsync as jest.Mock).mockResolvedValue({
            status: 'granted',
        });
        (Location.getCurrentPositionAsync as jest.Mock).mockRejectedValue(new Error('timeout'));

        const { getByText } = await render(<ReportHazardButton type="radar" />);
        await fireEvent.press(getByText('REPORTAR RADAR'));

        await waitFor(() => expect(mockShowAlert).toHaveBeenCalledTimes(1));
        expect(mockAddHazard).not.toHaveBeenCalled();
        expect(mockShowAlert.mock.calls[0][0]).not.toMatch(/Reportado/);
    });
});
