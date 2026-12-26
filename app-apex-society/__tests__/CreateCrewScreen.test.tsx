import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import CreateCrewScreen from '../src/screens/CreateCrewScreen';
import CrewListScreen from '../src/screens/CrewListScreen';
import { CrewProvider } from '../src/context/CrewContext';
import { ReputationProvider } from '../src/context/ReputationContext';
import { Alert } from 'react-native';

// Mock navigation
const mockGoBack = jest.fn();
jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        goBack: mockGoBack,
    }),
}));

// Mock Alert
jest.spyOn(Alert, 'alert');

const renderScreen = () => render(<CreateCrewScreen />, { wrapper: CrewProvider });

describe('<CreateCrewScreen />', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', async () => {
        const { getAllByText, getByText, getByPlaceholderText } = await renderScreen();

        expect(getAllByText('CRIAR EQUIPE').length).toBe(2);
        expect(getByText('NOME DA EQUIPE')).toBeTruthy();
        expect(getByPlaceholderText('Ex: Corredores Noturnos')).toBeTruthy();
    });

    it('shows error if name or tag is empty', async () => {
        const { getAllByText } = await renderScreen();
        const createBtn = getAllByText('CRIAR EQUIPE')[1]; // Second one is the button

        await fireEvent.press(createBtn);

        expect(Alert.alert).toHaveBeenCalledWith(
            'Erro',
            'Por favor, preencha o Nome e a Tag da Equipe',
        );
    });

    it('rejects whitespace-only name or tag', async () => {
        const { getByPlaceholderText, getAllByText } = await renderScreen();

        await fireEvent.changeText(getByPlaceholderText('Ex: Corredores Noturnos'), '   ');
        await fireEvent.changeText(getByPlaceholderText('Ex: CORR'), '   ');
        await fireEvent.press(getAllByText('CRIAR EQUIPE')[1]);

        expect(Alert.alert).toHaveBeenCalledWith(
            'Erro',
            'Por favor, preencha o Nome e a Tag da Equipe',
        );
    });

    it('shows error if tag is more than 5 characters', async () => {
        const { getByPlaceholderText, getAllByText } = await renderScreen();

        const nameInput = getByPlaceholderText('Ex: Corredores Noturnos');
        const tagInput = getByPlaceholderText('Ex: CORR');
        const createBtn = getAllByText('CRIAR EQUIPE')[1];

        await fireEvent.changeText(nameInput, 'My Crew');
        await fireEvent.changeText(tagInput, 'TOOLONG');

        await fireEvent.press(createBtn);

        expect(Alert.alert).toHaveBeenCalledWith('Erro', 'A Tag deve ter 5 caracteres ou menos');
    });

    it('creates crew successfully and goes back', async () => {
        const { getByPlaceholderText, getAllByText } = await renderScreen();

        const nameInput = getByPlaceholderText('Ex: Corredores Noturnos');
        const tagInput = getByPlaceholderText('Ex: CORR');
        const descInput = getByPlaceholderText('Sobre o que é a sua equipe?');
        const createBtn = getAllByText('CRIAR EQUIPE')[1];

        await fireEvent.changeText(nameInput, 'My Crew');
        await fireEvent.changeText(tagInput, 'COOL');
        await fireEvent.changeText(descInput, 'A really cool crew');

        await fireEvent.press(createBtn);

        expect(Alert.alert).toHaveBeenCalledWith(
            'Sucesso',
            'Equipe criada com sucesso!',
            expect.any(Array),
        );

        // Extract the OK button's onPress from the alert and call it to simulate user pressing OK
        const alertCall = (Alert.alert as jest.Mock).mock.calls[0];
        const okButton = alertCall[2].find((btn: any) => btn.text === 'OK');
        okButton.onPress();

        expect(mockGoBack).toHaveBeenCalled();
    });

    it('adds the created crew to the crew list', async () => {
        const { getByPlaceholderText, getAllByText, getByText, queryByText } = await render(
            <CrewProvider>
                <ReputationProvider>
                    <CreateCrewScreen />
                    <CrewListScreen />
                </ReputationProvider>
            </CrewProvider>,
        );
        expect(queryByText('Lobos da Serra')).toBeNull();

        await fireEvent.changeText(
            getByPlaceholderText('Ex: Corredores Noturnos'),
            '  Lobos da Serra ',
        );
        await fireEvent.changeText(getByPlaceholderText('Ex: CORR'), 'lobo');
        await fireEvent.press(getAllByText('CRIAR EQUIPE')[1]);

        expect(getByText('Lobos da Serra')).toBeTruthy();
        expect(getByText('LOBO')).toBeTruthy();
        expect(getByText(/^1 MEMBRO$/)).toBeTruthy();
    });

    it('calls goBack when cancel is pressed', async () => {
        const { getByText } = await renderScreen();
        const cancelBtn = getByText('CANCELAR');

        await fireEvent.press(cancelBtn);

        expect(mockGoBack).toHaveBeenCalled();
    });
});
