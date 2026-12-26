import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import TuningSimulator from '../src/components/TuningSimulator';
import { ReputationProvider } from '../src/context/ReputationContext';

describe('TuningSimulator', () => {
    const renderWithContext = (ui: React.ReactElement) => {
        return render(<ReputationProvider>{ui}</ReputationProvider>);
    };

    it('renders correctly with initial hp and engine', async () => {
        const { getByText } = await renderWithContext(
            <TuningSimulator initialHp="300 HP" engine="V8" />,
        );

        expect(getByText('TUNING SIMULATOR')).toBeTruthy();
        expect(getByText('V8')).toBeTruthy();
        expect(getByText('300 HP')).toBeTruthy();
    });

    it('applies ECU tune upgrade', async () => {
        const { getByText } = await renderWithContext(
            <TuningSimulator initialHp="300 HP" engine="V8" />,
        );

        const ecuButton = getByText('ECU TUNE (+50)');
        await fireEvent.press(ecuButton);

        expect(getByText('350 HP')).toBeTruthy();
    });

    it('applies multiple upgrades', async () => {
        const { getByText } = await renderWithContext(
            <TuningSimulator initialHp="300 HP" engine="V8" />,
        );

        await fireEvent.press(getByText('ECU TUNE (+50)'));
        await fireEvent.press(getByText('BIG TURBO (+120)'));

        expect(getByText('470 HP')).toBeTruthy();
    });

    it('increases wear when upgrades are applied', async () => {
        const { getByText } = await renderWithContext(
            <TuningSimulator initialHp="300 HP" engine="V8" />,
        );

        expect(getByText('0%')).toBeTruthy(); // Initial wear

        await fireEvent.press(getByText('ECU TUNE (+50)'));
        expect(getByText('10%')).toBeTruthy(); // Wear after one upgrade
    });
});
