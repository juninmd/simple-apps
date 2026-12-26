import React, { useState, useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { Circle } from 'react-native-maps';
import { useHazards } from '../../context/HazardContext';

interface PoliceChopperProps {
    region: {
        latitude: number;
        longitude: number;
    };
}

export default function PoliceChopper({ region }: PoliceChopperProps) {
    const { heatLevel } = useHazards();
    const [sweepAnim] = useState(() => new Animated.Value(0));
    const animRef = useRef<Animated.CompositeAnimation | null>(null);
    const [currentRadius, setCurrentRadius] = useState(800);

    useEffect(() => {
        if (heatLevel >= 4) {
            animRef.current = Animated.loop(
                Animated.sequence([
                    Animated.timing(sweepAnim, {
                        toValue: 1,
                        duration: 3000,
                        useNativeDriver: false,
                    }),
                    Animated.timing(sweepAnim, {
                        toValue: 0,
                        duration: 3000,
                        useNativeDriver: false,
                    }),
                ]),
            );
            animRef.current.start();
        } else {
            if (animRef.current) {
                animRef.current.stop();
            }
            sweepAnim.setValue(0);
        }

        return () => {
            if (animRef.current) {
                animRef.current.stop();
            }
        };
    }, [heatLevel, sweepAnim]);

    useEffect(() => {
        if (heatLevel >= 4) {
            const listenerId = sweepAnim.addListener(({ value }) => {
                // Interpolate value from 0-1 to a radius range (e.g. 500 to 1200)
                const pulse = 500 + value * 700;
                setCurrentRadius(pulse);
            });

            return () => {
                sweepAnim.removeListener(listenerId);
            };
        }
    }, [heatLevel, sweepAnim]);

    if (heatLevel < 4) {
        return null;
    }

    return (
        <Circle
            center={{
                latitude: region.latitude,
                longitude: region.longitude,
            }}
            radius={currentRadius}
            fillColor="rgba(255, 255, 255, 0.2)"
            strokeColor="rgba(255, 255, 255, 0.8)"
            strokeWidth={1}
            zIndex={2}
        />
    );
}
