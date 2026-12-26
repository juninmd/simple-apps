import { renderHook, act } from '@testing-library/react-native';
import { useSlipstream } from '../src/hooks/useSlipstream';

const mockAddReputation = jest.fn();
let mockMemberLocation = { latitude: -23.5505, longitude: -46.6333 };

jest.mock('../src/context/ConvoyContext', () => ({
    useConvoy: () => ({
        isConvoyActive: true,
        crewMembers: [{ userId: 'm1', username: 'NightRider', location: mockMemberLocation }],
    }),
}));

jest.mock('../src/context/ReputationContext', () => ({
    useReputation: () => ({ addReputation: mockAddReputation }),
}));

describe('useSlipstream', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllMocks();
        mockMemberLocation = { latitude: -23.5505, longitude: -46.6333 };
    });
    afterEach(() => jest.useRealTimers());

    it('only drafts above the speed threshold and awards passive reputation', async () => {
        const { result, rerender } = await renderHook(
            ({ speed }: { speed: number }) => useSlipstream(speed),
            {
                initialProps: { speed: 60 },
            },
        );
        expect(result.current.isDrafting).toBe(false);

        await rerender({ speed: 90 });
        expect(result.current.isDrafting).toBe(true);

        await act(() => {
            jest.advanceTimersByTime(5000);
        });
        expect(mockAddReputation).toHaveBeenCalledWith(5);
    });
});
