import { useState, useEffect } from 'react';
import { Location } from '../types';
import { useHazards } from '../context/HazardContext';

export function usePerfectRoute(currentLocation: Location | null, destination: Location | null) {
    const { hazards } = useHazards();
    const [routeWaypoints, setRouteWaypoints] = useState<Location[]>([]);
    const [isCalculating, setIsCalculating] = useState(false);

    const startLat = currentLocation?.latitude;
    const startLng = currentLocation?.longitude;
    const destLat = destination?.latitude;
    const destLng = destination?.longitude;

    useEffect(() => {
        if (
            startLat === undefined ||
            startLng === undefined ||
            destLat === undefined ||
            destLng === undefined
        ) {
            return;
        }

        const start = { latitude: startLat, longitude: startLng };
        const end = { latitude: destLat, longitude: destLng };

        // Schedule to avoid synchronous setState inside useEffect
        const showCalculating = setTimeout(() => setIsCalculating(true), 0);

        // Simulate an AI calculation avoiding hazards (mocking an A* algorithm for demo)
        const calculateRoute = setTimeout(() => {
            const waypoints: Location[] = [];
            waypoints.push(start);

            // Simple midpoint for mocking a curved route
            const midLat = (start.latitude + end.latitude) / 2;
            const midLng = (start.longitude + end.longitude) / 2;

            // Check if midpoint is near a high hazard, offset if so
            const nearHazard = hazards.some(
                (h) => Math.abs(h.location.latitude - midLat) < 0.01 && h.severity === 'high',
            );

            let offsetLat = midLat;
            let offsetLng = midLng;

            if (nearHazard) {
                // "Evade" the hazard by offsetting the route slightly
                offsetLat += 0.02;
                offsetLng += 0.02;
            }

            waypoints.push({ latitude: offsetLat, longitude: offsetLng });
            waypoints.push(end);

            setRouteWaypoints(waypoints);
            setIsCalculating(false);
        }, 1500);

        return () => {
            clearTimeout(showCalculating);
            clearTimeout(calculateRoute);
        };
    }, [startLat, startLng, destLat, destLng, hazards]);

    return { routeWaypoints, isCalculating };
}
