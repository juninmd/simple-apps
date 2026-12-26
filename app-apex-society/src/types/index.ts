export interface Location {
    latitude: number;
    longitude: number;
    address?: string;
}

export interface User {
    id: string;
    username: string;
    avatarUrl?: string;
    location: Location;
    crewId?: string;
    lastActive: string;
}

export interface Crew {
    id: string;
    name: string;
    tag: string;
    description?: string;
    logoUrl?: string;
    bannerUrl?: string;
    rank: string;
    memberCount: number;
    foundedYear: string;
    heatScore?: number;
    notoriety?: number;
}

export interface Event {
    id: string;
    title: string;
    hostId: string;
    crewId?: string;
    collabId?: string;
    location: Location;
    startTime: string;
    endTime: string;
    attendees: number;
    isPrivate: boolean;
    description?: string;
    eventType?: 'meet' | 'race' | 'checkpoint';
    riskLevel?: 'low' | 'medium' | 'high';
    prize?: string;
    isSecret?: boolean;
    passcode?: string;
    weather?: 'clear' | 'rain' | 'fog';
    hypeScore?: number; // Metric for Event Hype System
    status?: 'active' | 'scatter';
}

export interface Friend extends User {
    status: 'online' | 'offline' | 'driving';
}
