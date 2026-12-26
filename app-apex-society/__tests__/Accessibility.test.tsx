import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import EventCardActionButtons from '../src/components/EventCardActionButtons';
import CrewFormInputs from '../src/components/CrewFormInputs';
import FormInput from '../src/components/FormInput';
import CarCard from '../src/components/CarCard';
import { ReputationProvider } from '../src/context/ReputationContext';

const noop = () => {};

describe('names and roles for screen readers', () => {
    it('reads the label of each form field, not only its example', async () => {
        const onChange = jest.fn();
        const { getByLabelText } = await render(
            <FormInput label="USUÁRIO" placeholder="Ex: DriftKingBR" onChangeText={onChange} />,
        );
        await fireEvent.changeText(getByLabelText('USUÁRIO'), 'Ana');
        expect(onChange).toHaveBeenCalledWith('Ana');
    });

    it('names every field of the new crew form', async () => {
        const { getByLabelText } = await render(
            <CrewFormInputs
                name=""
                setName={noop}
                tag=""
                setTag={noop}
                description=""
                setDescription={noop}
            />,
        );
        for (const label of ['NOME DA EQUIPE', 'TAG (MÁX 5 CARACTERES)', 'DESCRIÇÃO']) {
            expect(getByLabelText(label)).toBeTruthy();
        }
    });

    it('announces the event actions as buttons', async () => {
        const { getByRole } = await render(
            <EventCardActionButtons
                isLive={false}
                rsvp={false}
                onFastTrackPress={noop}
                onRsvpPress={noop}
            />,
        );
        expect(getByRole('button', { name: 'PARTICIPAR' })).toBeTruthy();
        expect(getByRole('button', { name: 'PASS' })).toBeTruthy();
    });

    it('names the buttons that only show an icon', async () => {
        const { getByRole } = await render(
            <ReputationProvider>
                <CarCard
                    car={{ id: 'c', name: 'RX-7', image: '', specs: { engine: '13B', hp: '400' } }}
                    isRespected={false}
                    onRespect={noop}
                    respectCount={3}
                />
            </ReputationProvider>,
        );
        for (const name of ['Modo vitrine', 'Simular preparação do motor', 'Dar respeito, 3']) {
            expect(getByRole('button', { name })).toBeTruthy();
        }
    });
});
