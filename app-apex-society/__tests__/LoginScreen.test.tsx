import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import LoginScreen from '../src/screens/LoginScreen';
import { AuthProvider } from '../src/context/AuthContext';

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({ navigate: jest.fn() }),
}));

const renderLogin = () =>
    render(
        <AuthProvider>
            <LoginScreen />
        </AuthProvider>,
    );

describe('<LoginScreen />', () => {
    beforeEach(() => jest.useFakeTimers());
    afterEach(() => jest.useRealTimers());

    it('mostra o erro na tela quando o usuário está vazio', async () => {
        const { getByText, getByRole } = await renderLogin();
        await fireEvent.press(getByText('ENTRAR'));
        expect(getByRole('alert')).toHaveTextContent('Por favor, insira o nome de usuário.');
    });

    it('mostra carregando e depois o erro de usuário inexistente na tela', async () => {
        const { getByText, getByPlaceholderText, findByRole } = await renderLogin();
        await fireEvent.changeText(getByPlaceholderText('Ex: DriftKingBR'), 'ghost');
        // RNTL 14 aguarda a promise do onPress; com fake timers o login so termina
        // depois de avancar o relogio, entao o press e aguardado dentro do act.
        const pressing = fireEvent.press(getByText('ENTRAR'));

        // Deixa o act interno do fireEvent concluir sem avancar o relogio falso.
        for (let i = 0; i < 10; i++) await Promise.resolve();
        expect(getByText('ENTRANDO...')).toBeTruthy();
        await act(() => jest.advanceTimersByTimeAsync(500));
        await pressing;

        expect(await findByRole('alert')).toHaveTextContent(/Usuário não encontrado/);
        expect(getByText('ENTRAR')).toBeTruthy();
    });

    it('limpa o erro quando o usuário volta a digitar', async () => {
        const { getByText, getByPlaceholderText, queryByRole } = await renderLogin();
        await fireEvent.press(getByText('ENTRAR'));
        await fireEvent.changeText(getByPlaceholderText('Ex: DriftKingBR'), 'D');
        expect(queryByRole('alert')).toBeNull();
    });
});
