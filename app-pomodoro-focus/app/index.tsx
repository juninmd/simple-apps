import React, { useEffect, useRef, useState } from 'react';
import { AppState, StyleSheet, Text, View, TouchableOpacity, Vibration } from 'react-native';
import { readTimer, stoppedAt, toggleTimer } from '../src/timer';

export default function App() {
    const [timer, setTimer] = useState(() => stoppedAt('focus'));
    const { mode, remaining } = timer;
    const isActive = timer.endAt !== null;

    useEffect(() => {
        if (!isActive) return;
        const refresh = () => setTimer(current => readTimer(current, Date.now()));
        const interval = setInterval(refresh, 1000);
        // JavaScript timers stop while the app is in the background: catch up on return.
        const subscription = AppState.addEventListener('change', refresh);
        return () => {
            clearInterval(interval);
            subscription.remove();
        };
    }, [isActive]);

    const lastMode = useRef(mode);
    useEffect(() => {
        if (lastMode.current === mode) return;
        lastMode.current = mode;
        Vibration.vibrate();
    }, [mode]);

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    const toggle = () => setTimer(current => toggleTimer(current, Date.now()));
    const reset = () => setTimer(current => stoppedAt(current.mode));

    return (
        <View style={[styles.container, { backgroundColor: mode === 'focus' ? '#ff8a80' : '#b9f6ca' }]}>
            <Text style={styles.title}>{mode === 'focus' ? 'Focus Time' : 'Break Time'}</Text>
            <Text style={styles.timer}>{`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}</Text>

            <TouchableOpacity style={styles.button} onPress={toggle}>
                <Text style={styles.buttonText}>{isActive ? 'PAUSE' : 'START'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={reset} style={styles.resetBtn}>
                <Text style={styles.resetText}>Reset</Text>
            </TouchableOpacity>

            {mode === 'break' && (
                <View style={styles.adBanner}>
                    <Text style={styles.adText}>[Ad: Relaxing Music]</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 32, color: '#fff', marginBottom: 20, fontWeight: 'bold' },
    timer: { fontSize: 80, color: '#fff', fontWeight: 'bold', marginBottom: 40 },
    button: { backgroundColor: 'rgba(255,255,255,0.3)', paddingHorizontal: 40, paddingVertical: 20, borderRadius: 50, marginBottom: 20 },
    buttonText: { fontSize: 24, color: '#fff', fontWeight: 'bold' },
    resetBtn: { padding: 10 },
    resetText: { color: 'rgba(255,255,255,0.8)', fontSize: 18 },
    adBanner: { position: 'absolute', bottom: 50, padding: 20, backgroundColor: '#fff', borderRadius: 10, elevation: 5 },
    adText: { color: '#333' }
});
