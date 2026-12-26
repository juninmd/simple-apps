import React from 'react';
import { renderHook, act } from '@testing-library/react-native';
import { AuthProvider, useAuth } from '../src/context/AuthContext';

const setup = async () => {
    const { result } = await renderHook(() => useAuth(), {
        wrapper: ({ children }: { children: React.ReactNode }) => (
            <AuthProvider>{children}</AuthProvider>
        ),
    });
    const login = async (username: string) => {
        let error: unknown;
        await act(async () => {
            const pending = result.current.login(username).catch((err: unknown) => {
                error = err;
            });
            await jest.advanceTimersByTimeAsync(500);
            await pending;
        });
        return error;
    };
    return { result, login };
};

describe('AuthContext', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('lets a new account sign in', async () => {
        const { result, login } = await setup();
        await act(async () => result.current.signup('novo_piloto', 'segredo1'));

        expect(await login('novo_piloto')).toBeUndefined();
        expect(result.current.isAuthenticated).toBe(true);
        expect(result.current.user?.username).toBe('novo_piloto');
    });

    it.each(['driftkingbr', 'DriftKingBR ', ' DRIFTKINGBR'])('signs in as %p', async (typed) => {
        const { result, login } = await setup();
        expect(await login(typed)).toBeUndefined();
        expect(result.current.user?.username).toBe('DriftKingBR');
    });

    it.each([
        ['ab', 'segredo1', /pelo menos 3/],
        ['a'.repeat(21), 'segredo1', /no máximo 20/],
        ['piloto veloz', 'segredo1', /apenas letras/],
        ['SPEEDDEMON', 'segredo1', /já está em uso/],
        ['novo_piloto', '12345', /pelo menos 6/],
    ])('rejects the signup of %p with password %p', async (username, password, message) => {
        const { result } = await setup();
        expect(() => result.current.signup(username, password)).toThrow(message);
    });
});
