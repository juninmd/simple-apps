import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { ReactNode } from 'react';

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
}

interface UIContextType {
    // Alert State
    alertMessage: string | null;
    showAlert: (message: string) => void;
    hideAlert: () => void;

    // Notification State
    notifications: Notification[];
    addNotification: (notification: Omit<Notification, 'id'>) => void;
    removeNotification: (id: string) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

const FAKE_NOTIFICATIONS = [
    {
        title: 'Novo Encontro',
        message: 'Encontro noturno marcado perto de você!',
        type: 'info' as const,
    },
    {
        title: 'Alerta de Radar',
        message: 'Radar reportado na sua rota.',
        type: 'warning' as const,
    },
    {
        title: 'Convite de Equipe',
        message: 'NightRiders convidou você para a equipe.',
        type: 'success' as const,
    },
    {
        title: 'Risco Elevado',
        message: 'Blitz reportada há poucos minutos na zona leste.',
        type: 'error' as const,
    },
];

export function UIProvider({ children }: { children: ReactNode }) {
    // --- Alert Logic ---
    const [alertMessage, setAlertMessage] = useState<string | null>(null);
    const alertTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showAlert = useCallback((message: string) => {
        setAlertMessage(message);

        if (alertTimeoutRef.current) {
            clearTimeout(alertTimeoutRef.current);
        }

        // Automatically hide after 4 seconds
        alertTimeoutRef.current = setTimeout(() => {
            setAlertMessage(null);
            alertTimeoutRef.current = null;
        }, 4000);
    }, []);

    const hideAlert = useCallback(() => {
        if (alertTimeoutRef.current) {
            clearTimeout(alertTimeoutRef.current);
            alertTimeoutRef.current = null;
        }
        setAlertMessage(null);
    }, []);

    // --- Notification Logic ---
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const idCounter = useRef(0);
    const notificationTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

    const removeNotification = useCallback((id: string) => {
        const timer = notificationTimers.current.get(id);
        if (timer) {
            clearTimeout(timer);
            notificationTimers.current.delete(id);
        }
        setNotifications((prev) => prev.filter((n) => n.id !== id));
    }, []);

    const addNotification = useCallback(
        (notification: Omit<Notification, 'id'>) => {
            idCounter.current += 1;
            const id = `notif-${idCounter.current}`;
            setNotifications((prev) => [...prev, { ...notification, id }]);

            // Auto remove after 5 seconds
            const timer = setTimeout(() => removeNotification(id), 5000);
            notificationTimers.current.set(id, timer);
        },
        [removeNotification],
    );

    React.useEffect(() => {
        const alertTimer = alertTimeoutRef;
        const timers = notificationTimers.current;

        return () => {
            if (alertTimer.current) clearTimeout(alertTimer.current);
            timers.forEach((timer) => clearTimeout(timer));
            timers.clear();
        };
    }, []);

    // Simulate Background Push Notifications
    React.useEffect(() => {
        if (process.env.NODE_ENV === 'test') return;

        const interval = setInterval(() => {
            const randomMsg =
                FAKE_NOTIFICATIONS[Math.floor(Math.random() * FAKE_NOTIFICATIONS.length)];
            addNotification(randomMsg);
        }, 60000); // 1 minute

        return () => clearInterval(interval);
    }, [addNotification]);

    const value = useMemo(
        () => ({
            alertMessage,
            showAlert,
            hideAlert,
            notifications,
            addNotification,
            removeNotification,
        }),
        [alertMessage, notifications, showAlert, hideAlert, addNotification, removeNotification],
    );

    return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
    const context = useContext(UIContext);
    if (context === undefined) {
        throw new Error('useUI must be used within a UIProvider');
    }
    return context;
}
