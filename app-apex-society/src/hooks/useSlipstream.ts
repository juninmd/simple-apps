import { useEffect, useMemo } from 'react';
import { useConvoy } from '../context/ConvoyContext';
import { useReputation } from '../context/ReputationContext';

// Thresholds for the Slipstream Gamification Feature
const SLIPSTREAM_MIN_SPEED = 80; // km/h
const SLIPSTREAM_MAX_DISTANCE = 0.005; // Mock latitude/longitude distance threshold (~500m)

export function useSlipstream(currentSpeed: number) {
    const { isConvoyActive, crewMembers } = useConvoy();
    const { addReputation } = useReputation();

    // Derived during render instead of scheduling a timeout on every speed tick.
    const isDrafting = useMemo(() => {
        if (!isConvoyActive || currentSpeed < SLIPSTREAM_MIN_SPEED) return false;

        return crewMembers.some((member) => {
            const latDiff = Math.abs(member.location.latitude - -23.5505);
            const lngDiff = Math.abs(member.location.longitude - -46.6333);
            // Simple euclidean distance approximation for the mock
            return Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) < SLIPSTREAM_MAX_DISTANCE;
        });
    }, [isConvoyActive, currentSpeed, crewMembers]);

    // Award passive REP while drafting
    useEffect(() => {
        if (!isDrafting) return;

        const repInterval = setInterval(() => {
            addReputation(5); // Award 5 REP every few seconds
        }, 5000);

        return () => clearInterval(repInterval);
    }, [isDrafting, addReputation]);

    return { isDrafting };
}
