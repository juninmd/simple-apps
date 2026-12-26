import React from 'react';
import { render } from '@testing-library/react-native';
import CreateEventDateTimeInput from '../src/components/CreateEventDateTimeInput';

describe('CreateEventDateTimeInput', () => {
    it('renders date and time inputs correctly', async () => {
        const tree = await render(
            <CreateEventDateTimeInput
                date="01/01/2025"
                setDate={() => {}}
                time="12:00"
                setTime={() => {}}
            />,
        );
        expect(tree.toJSON()).toBeTruthy();
    });
});
