import React, { createContext, useCallback, useContext, useMemo, useState, ReactNode } from 'react';
import { Crew } from '../types';
import { MOCK_CREWS } from '../data/mock';

export type NewCrew = Pick<Crew, 'name' | 'tag' | 'description'>;

interface CrewContextType {
    crews: Crew[];
    addCrew: (crew: NewCrew) => void;
}

const CrewContext = createContext<CrewContextType | undefined>(undefined);

export const useCrews = () => {
    const context = useContext(CrewContext);
    if (!context) {
        throw new Error('useCrews must be used within a CrewProvider');
    }
    return context;
};

export const CrewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [crews, setCrews] = useState<Crew[]>(MOCK_CREWS);

    const addCrew = useCallback((crew: NewCrew) => {
        const now = new Date();
        const newCrew: Crew = {
            ...crew,
            id: `crew-${now.getTime()}`,
            rank: 'INICIANTE',
            memberCount: 1,
            foundedYear: `'${String(now.getFullYear()).slice(-2)}`,
            heatScore: 0,
            notoriety: 0,
        };
        setCrews((prevCrews) => [newCrew, ...prevCrews]);
    }, []);

    const value = useMemo(() => ({ crews, addCrew }), [crews, addCrew]);

    return <CrewContext.Provider value={value}>{children}</CrewContext.Provider>;
};
