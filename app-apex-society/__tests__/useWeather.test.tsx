import React from 'react';
import { Text } from 'react-native';
import { act, render } from '@testing-library/react-native';
import { useWeather } from '../src/hooks/useWeather';

const Reader = ({ id }: { id: string }) => <Text testID={id}>{useWeather().condition}</Text>;

describe('useWeather', () => {
    beforeEach(() => jest.useFakeTimers());

    afterEach(() => {
        jest.restoreAllMocks();
        jest.useRealTimers();
    });

    it('gives the same weather to every component, now and after it changes', async () => {
        const draws = [0.1, 0.5, 0.9];
        let turn = 0;
        jest.spyOn(Math, 'random').mockImplementation(() => draws[turn++ % draws.length]);

        const { getByTestId } = await render(
            <>
                <Reader id="banner" />
                <Reader id="bonus" />
                <Reader id="form" />
            </>,
        );
        const shown = () =>
            ['banner', 'bonus', 'form'].map((id) => getByTestId(id).props.children as string);

        expect(new Set(shown()).size).toBe(1);

        turn = 0;
        const seen = new Set<string>();
        for (let minute = 0; minute < 3; minute++) {
            await act(async () => {
                jest.advanceTimersByTime(60000);
            });
            expect(new Set(shown()).size).toBe(1);
            seen.add(shown()[0]);
        }
        expect(seen).toEqual(new Set(['clear', 'rain', 'fog']));
    });

    it('runs one timer for everybody and stops it when nobody is reading', async () => {
        const start = jest.spyOn(global, 'setInterval');
        const stop = jest.spyOn(global, 'clearInterval');
        const { unmount } = await render(
            <>
                <Reader id="banner" />
                <Reader id="bonus" />
            </>,
        );
        const weatherTimers = start.mock.results.filter(
            (_, call) => start.mock.calls[call][1] === 60000,
        );
        expect(weatherTimers).toHaveLength(1);
        await unmount();
        expect(stop).toHaveBeenCalledWith(weatherTimers[0].value);
    });
});
