import { useSyncExternalStore } from 'react';

export type WeatherCondition = 'clear' | 'rain' | 'fog';

const CONDITIONS: WeatherCondition[] = ['clear', 'rain', 'fog'];
const CHANGE_EVERY_MS = 60000;

const drawCondition = () => CONDITIONS[Math.floor(Math.random() * CONDITIONS.length)];

// One mock weather for the whole app: every screen, banner and bonus reads the same condition.
let condition = drawCondition();
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    timer ??= setInterval(() => {
        condition = drawCondition();
        listeners.forEach((notify) => notify());
    }, CHANGE_EVERY_MS);

    return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
            clearInterval(timer);
            timer = undefined;
        }
    };
}

const getCondition = () => condition;

export function useWeather() {
    const current = useSyncExternalStore(subscribe, getCondition, getCondition);

    return {
        condition: current,
        isRaining: current === 'rain',
        isFoggy: current === 'fog',
    };
}
