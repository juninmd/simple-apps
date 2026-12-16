import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Alert } from 'react-native';
import App from './App';

// Mock Alert
jest.spyOn(Alert, 'alert');

// Mock expo-audio
jest.mock('expo-audio', () => {
    const mockPlayer = {
        play: jest.fn(),
        seekTo: jest.fn(() => Promise.resolve()),
        remove: jest.fn(),
    };
    const mockRecorder = {
        prepareToRecordAsync: jest.fn(() => Promise.resolve()),
        record: jest.fn(),
        stop: jest.fn(() => Promise.resolve()),
        getStatus: jest.fn(() => ({ durationMillis: 1000 })),
        uri: 'test-uri',
    };

    return {
        requestRecordingPermissionsAsync: jest.fn(() => Promise.resolve({ status: 'granted', granted: true })),
        setAudioModeAsync: jest.fn(() => Promise.resolve()),
        useAudioRecorder: jest.fn(() => mockRecorder),
        createAudioPlayer: jest.fn(() => mockPlayer),
        RecordingPresets: {
            HIGH_QUALITY: {},
        },
    };
});

describe('<App />', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', async () => {
        const { getByText } = await render(<App />);
        expect(getByText('Voice Vault 🎙️')).toBeTruthy();
        expect(getByText('RECORD')).toBeTruthy();
    });

    it('records and saves a voice note', async () => {
        const { getByText } = await render(<App />);

        // Start Recording
        await fireEvent.press(getByText('RECORD'));

        await waitFor(() => expect(getByText('STOP')).toBeTruthy());
        expect(getByText('Recording...')).toBeTruthy();

        // Stop Recording
        await fireEvent.press(getByText('STOP'));

        await waitFor(() => expect(getByText('RECORD')).toBeTruthy());
        expect(getByText('Stopped recording')).toBeTruthy();

        await waitFor(() => {
            expect(Alert.alert).toHaveBeenCalledWith("Saved", "Voice note saved! [Ad: Cloud Storage]");
        });

        expect(getByText(/Note #1/)).toBeTruthy();
    });

    it('deletes a recording', async () => {
        const { getByText, queryByText } = await render(<App />);

        // Record first
        await fireEvent.press(getByText('RECORD'));
        await waitFor(() => getByText('STOP'));
        await fireEvent.press(getByText('STOP'));
        await waitFor(() => getByText('RECORD'));

        // Check if item exists
        expect(getByText(/Note #1/)).toBeTruthy();

        // Delete
        const deleteBtn = getByText('Delete');
        await fireEvent.press(deleteBtn);

        // Verify item is gone
        await waitFor(() => {
            expect(queryByText(/Note #1/)).toBeNull();
        });
    });
});
