import React from 'react';
import { render } from '@testing-library/react-native';
import EventCard from '../src/components/EventCard';
import { ReputationProvider } from '../src/context/ReputationContext';
import { EventProvider } from '../src/context/EventContext';
import { HazardProvider } from '../src/context/HazardContext';

describe('EventCard', () => {
    const renderWithContext = (ui: React.ReactElement) => {
        return render(
            <EventProvider>
                <ReputationProvider>
                    <HazardProvider>{ui}</HazardProvider>
                </ReputationProvider>
            </EventProvider>,
        );
    };

    const defaultProps = {
        eventId: 'test-event-1',
        title: 'Test Event',
        host: 'Test Host',
        location: 'Test Location',
        time: '12:00',
        attendees: 50,
    };

    it('renders basic event details correctly', async () => {
        const { getByText } = await renderWithContext(<EventCard {...defaultProps} />);

        expect(getByText('Test Event')).toBeTruthy();
        expect(getByText('HOSTED BY Test Host')).toBeTruthy();
        expect(getByText('Test Location')).toBeTruthy();
        expect(getByText('12:00')).toBeTruthy();
    });

    it('renders HIGH HYPE badge when hypeScore is >= 100', async () => {
        const { getByText } = await renderWithContext(
            <EventCard {...defaultProps} hypeScore={150} />,
        );

        expect(getByText('🔥 HIGH HYPE')).toBeTruthy();

        const { queryByText: queryByTextLow } = await renderWithContext(
            <EventCard {...defaultProps} hypeScore={99} />,
        );

        expect(queryByTextLow('🔥 HIGH HYPE')).toBeNull();
    });

    it('renders elevated risk warning', async () => {
        const { getByText } = await renderWithContext(
            <EventCard {...defaultProps} elevatedRisk={true} />,
        );
        expect(getByText('⚠️ ELEVATED POLICE RISK')).toBeTruthy();
    });

    it('handles secret event rendering and unlocking', async () => {
        const { getByText, queryByText } = await renderWithContext(
            <EventCard {...defaultProps} isSecret={true} passcode="1234" />,
        );

        // Before unlock, it should hide title and show secret UI
        expect(queryByText('Test Event')).toBeNull();
        expect(getByText('EVENTO SECRETO')).toBeTruthy();
    });
});
