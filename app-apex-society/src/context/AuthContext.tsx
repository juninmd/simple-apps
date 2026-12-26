import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';
import { MOCK_USERS } from '../data/mock';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
    login: (username: string) => Promise<void>;
    signup: (username: string, password: string) => void;
    logout: () => void;
}

const MIN_USERNAME = 3;
const MAX_USERNAME = 20;
const MIN_PASSWORD = 6;

// Spaces and casing never tell two drivers apart: phone keyboards add both on their own.
const normalize = (username: string) => username.trim().toLowerCase();

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<AuthState>({
        user: null,
        isAuthenticated: false,
    });
    // Kept in memory, like the rest of the demo data: a reload brings back only the mock users.
    const [users, setUsers] = useState<User[]>(MOCK_USERS);

    const findUser = (username: string) =>
        users.find((u) => normalize(u.username) === normalize(username));

    // The password is only checked for length and then dropped: there is no backend to keep it.
    const signup = (username: string, password: string) => {
        const name = username.trim();
        if (name.length < MIN_USERNAME || name.length > MAX_USERNAME) {
            throw new Error(
                `O usuário precisa ter pelo menos ${MIN_USERNAME} caracteres e no máximo ${MAX_USERNAME}.`,
            );
        }
        if (!/^[A-Za-z0-9_]+$/.test(name)) {
            throw new Error('Use apenas letras sem acento, números e _ no usuário.');
        }
        if (findUser(name)) {
            throw new Error('Esse nome de rua já está em uso. Escolha outro.');
        }
        if (password.length < MIN_PASSWORD) {
            throw new Error(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`);
        }
        setUsers((prev) => [
            ...prev,
            {
                id: `user-signup-${prev.length + 1}`,
                username: name,
                location: { latitude: -23.5505, longitude: -46.6333 },
                lastActive: 'Agora',
            },
        ]);
    };

    const login = async (username: string) => {
        if (username.trim().length < MIN_USERNAME) {
            return Promise.reject(
                new Error(`O usuário precisa ter pelo menos ${MIN_USERNAME} caracteres.`),
            );
        }

        // Simulate an API call
        return new Promise<void>((resolve, reject) => {
            setTimeout(() => {
                const user = findUser(username);
                if (user) {
                    setState({ user, isAuthenticated: true });
                    resolve();
                } else {
                    reject(
                        new Error(
                            'Usuário não encontrado. Crie uma conta ou teste com DriftKingBR ou SpeedDemon.',
                        ),
                    );
                }
            }, 500);
        });
    };

    const logout = () => {
        setState({ user: null, isAuthenticated: false });
    };

    return (
        <AuthContext.Provider value={{ ...state, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
