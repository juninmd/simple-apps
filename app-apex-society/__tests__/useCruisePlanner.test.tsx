import { renderHook, act } from '@testing-library/react-native';
import { useCruisePlanner } from '../src/hooks/useCruisePlanner';

describe('useCruisePlanner', () => {
    it('accepts the first waypoint in the same tick the planner is enabled', async () => {
        const { result } = await renderHook(() => useCruisePlanner());
        const point = { latitude: -23.55, longitude: -46.63 };

        await act(() => {
            result.current.togglePlanner();
            result.current.addWaypoint(point);
        });

        expect(result.current.isPlannerActive).toBe(true);
        expect(result.current.waypoints).toEqual([point]);
    });

    it('clears waypoints when the planner is closed', async () => {
        const { result } = await renderHook(() => useCruisePlanner());

        await act(() => {
            result.current.togglePlanner();
            result.current.addWaypoint({ latitude: -23.55, longitude: -46.63 });
        });
        await act(() => result.current.togglePlanner());

        expect(result.current.isPlannerActive).toBe(false);
        expect(result.current.waypoints).toEqual([]);
    });
});
