import { renderHook, act } from '@testing-library/react-native';
import { usePerfectRoute } from '../src/hooks/usePerfectRoute';
import { Location } from '../src/types';

jest.mock('../src/context/HazardContext', () => ({
    useHazards: () => ({ hazards: [] }),
}));

const start = { latitude: -23.55, longitude: -46.63 };
const destination = { latitude: -23.5, longitude: -46.58 };

describe('usePerfectRoute', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('finishes the route despite new coordinate objects on every render', async () => {
        const { result, rerender } = await renderHook(
            ({ from, to }: { from: Location | null; to: Location | null }) =>
                usePerfectRoute(from, to),
            { initialProps: { from: start, to: destination } },
        );

        await act(() => {
            jest.advanceTimersByTime(300);
            rerender({ from: { ...start }, to: { ...destination } });
            jest.advanceTimersByTime(300);
            rerender({ from: { ...start }, to: { ...destination } });
            jest.advanceTimersByTime(900);
        });

        expect(result.current.routeWaypoints).toHaveLength(3);
        expect(result.current.isCalculating).toBe(false);
    });
});
