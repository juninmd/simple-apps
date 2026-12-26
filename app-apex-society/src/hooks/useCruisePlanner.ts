import { useCallback, useState } from 'react';
import { Location } from '../types';

interface PlannerState {
    active: boolean;
    waypoints: Location[];
}

export function useCruisePlanner() {
    const [planner, setPlanner] = useState<PlannerState>({ active: false, waypoints: [] });

    const togglePlanner = useCallback(() => {
        setPlanner((prev) =>
            prev.active ? { active: false, waypoints: [] } : { ...prev, active: true },
        );
    }, []);

    const addWaypoint = useCallback((loc: Location) => {
        setPlanner((prev) =>
            prev.active ? { ...prev, waypoints: [...prev.waypoints, loc] } : prev,
        );
    }, []);

    const clearWaypoints = useCallback(() => {
        setPlanner((prev) => (prev.waypoints.length === 0 ? prev : { ...prev, waypoints: [] }));
    }, []);

    return {
        isPlannerActive: planner.active,
        waypoints: planner.waypoints,
        togglePlanner,
        addWaypoint,
        clearWaypoints,
    };
}
