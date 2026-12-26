import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { TurfProvider, useTurf, Territory } from '../src/context/TurfContext';

describe('TurfContext', () => {
    it('initializes with mock territories', async () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <TurfProvider>{children}</TurfProvider>
        );

        const { result } = await renderHook(() => useTurf(), { wrapper });

        expect(result.current.territories.length).toBeGreaterThan(0);
        expect(result.current.territories[0].dominance).toBeDefined();
    });

    it('claimTurf updates territory dominance', async () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <TurfProvider>{children}</TurfProvider>
        );

        const { result } = await renderHook(() => useTurf(), { wrapper });

        const firstTerritoryId = result.current.territories[0].id;
        const initialDominance = result.current.territories[0].dominance;

        await act(() => {
            result.current.claimTurf(firstTerritoryId, 5);
        });

        const updatedTerritory = result.current.territories.find(
            (t: Territory) => t.id === firstTerritoryId,
        );

        expect(updatedTerritory?.dominance).toBe(Math.min(100, initialDominance + 5));
    });

    it('flagCrew reduces heat score and dominance', async () => {
        const wrapper = ({ children }: { children: React.ReactNode }) => (
            <TurfProvider>{children}</TurfProvider>
        );

        const { result } = await renderHook(() => useTurf(), { wrapper });

        const crewId = result.current.territories[0].crewId;
        const initialDominance = result.current.territories[0].dominance;

        const initialHeat = result.current.crewHeatScores[crewId] || 0;

        await act(() => {
            result.current.flagCrew(crewId, 20);
        });

        const updatedTerritory = result.current.territories.find(
            (t: Territory) => t.crewId === crewId,
        );

        expect(result.current.crewHeatScores[crewId]).toBe(Math.max(0, initialHeat - 20));
        expect(updatedTerritory?.dominance).toBe(Math.max(0, initialDominance - 20));
    });

    it('throws error when useTurf is used outside provider', async () => {
        const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

        await expect(renderHook(() => useTurf())).rejects.toThrow(
            'useTurf must be used within a TurfProvider',
        );

        consoleError.mockRestore();
    });
});
