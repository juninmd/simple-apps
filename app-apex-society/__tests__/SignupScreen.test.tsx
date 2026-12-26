import React from 'react';
import { Alert } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import SignupScreen from '../src/screens/SignupScreen';
import { AuthProvider } from '../src/context/AuthContext';

jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({ navigate: jest.fn() }),
}));

const renderSignup = () =>
    render(
        <AuthProvider>
            <SignupScreen />
        </AuthProvider>,
    );

describe('<SignupScreen />', () => {
    beforeEach(() => {
        jest.spyOn(Alert, 'alert').mockImplementation(() => {});
    });
    afterEach(() => jest.restoreAllMocks());

    const fill = async (utils: Awaited<ReturnType<typeof render>>, user: string, pass: string) => {
        await fireEvent.changeText(utils.getByPlaceholderText('Escolha seu nome de rua'), user);
        await fireEvent.changeText(utils.getByPlaceholderText('Sua senha secreta'), pass);
        await fireEvent.press(utils.getByText('CRIAR CONTA'));
    };

    it('não confirma conta com campos vazios e mostra o erro na tela', async () => {
        const utils = await renderSignup();
        await fill(utils, '  ', '');
        expect(Alert.alert).not.toHaveBeenCalled();
        expect(utils.getByRole('alert')).toHaveTextContent(/pelo menos 3 caracteres/);
    });

    it('exige senha com pelo menos 6 caracteres', async () => {
        const utils = await renderSignup();
        await fill(utils, 'NightRider', '123');
        expect(Alert.alert).not.toHaveBeenCalled();
        expect(utils.getByRole('alert')).toHaveTextContent(/senha precisa ter pelo menos 6/);
    });

    it('confirma a conta com dados válidos', async () => {
        const utils = await renderSignup();
        await fill(utils, 'NightRider', 'segredo1');
        expect(Alert.alert).toHaveBeenCalledWith(
            'Sucesso',
            'Conta criada com sucesso! Você pode fazer login agora.',
            expect.any(Array),
        );
        expect(utils.queryByRole('alert')).toBeNull();
    });

    it('avisa quando o nome já existe, sem diferenciar maiúsculas', async () => {
        const utils = await renderSignup();
        await fill(utils, 'driftkingbr ', 'segredo1');
        expect(Alert.alert).not.toHaveBeenCalled();
        expect(utils.getByRole('alert')).toHaveTextContent(/já está em uso/);
    });
});
