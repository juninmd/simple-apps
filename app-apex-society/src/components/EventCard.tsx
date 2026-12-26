import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EventCardBadges from './EventCardBadges';
import EventCardRaceDetails from './EventCardRaceDetails';
import EventCardSecret from './EventCardSecret';
import EventCardInfo from './EventCardInfo';
import EventCardFooter from './EventCardFooter';
import EventHypeIndicator from './EventHypeIndicator';
import GeofencedCheckIn from './GeofencedCheckIn';
import { styles } from './EventCardStyles';
import { useHazards } from '../context/HazardContext';

interface EventCardProps {
    eventId: string;
    title: string;
    host: string;
    location: string;
    time: string;
    attendees: number;
    isPrivate?: boolean;
    eventType?: 'meet' | 'race' | 'checkpoint';
    riskLevel?: 'low' | 'medium' | 'high';
    prize?: string;
    isSecret?: boolean;
    passcode?: string;
    weather?: 'clear' | 'rain' | 'fog';
    elevatedRisk?: boolean;
    hypeScore?: number;
    status?: 'active' | 'scatter';
    eventLatitude?: number;
    eventLongitude?: number;
    onPress?: () => void;
}

export default function EventCard({
    eventId,
    title,
    host,
    location,
    time,
    attendees,
    isPrivate,
    eventType,
    riskLevel,
    prize,
    isSecret,
    passcode,
    weather,
    elevatedRisk,
    hypeScore = 0,
    status,
    eventLatitude,
    eventLongitude,
    onPress,
}: EventCardProps) {
    const [isUnlocked, setIsUnlocked] = React.useState(false);
    const { heatLevel } = useHazards();
    const isElevatedRisk = elevatedRisk !== undefined ? elevatedRisk : heatLevel > 2;

    if (isSecret && !isUnlocked) {
        return (
            <EventCardSecret
                host={host}
                eventLocation={location}
                passcode={passcode}
                isPrivate={isPrivate}
                eventType={eventType}
                onUnlock={() => setIsUnlocked(true)}
            />
        );
    }

    return (
        <TouchableOpacity
            style={[styles.container, isElevatedRisk && styles.containerElevatedRisk]}
            onPress={onPress}
        >
            <EventHypeIndicator hypeScore={hypeScore} />
            <View style={styles.header}>
                <Text style={styles.host}>HOSTED BY {host}</Text>
                <EventCardBadges isPrivate={isPrivate} eventType={eventType} />
            </View>

            <View style={styles.titleContainer}>
                <Text style={styles.title} numberOfLines={2}>
                    {title}
                </Text>
                {hypeScore >= 100 && (
                    <View style={styles.hypeBadge}>
                        <Text style={styles.hypeText}>🔥 HIGH HYPE</Text>
                    </View>
                )}
                {status === 'scatter' && (
                    <View style={styles.scatterBadge}>
                        <Text style={styles.scatterText}>SCATTER!</Text>
                    </View>
                )}
            </View>

            <EventCardInfo time={time} location={location} weather={weather} />

            {isElevatedRisk && (
                <View style={styles.elevatedRiskContainer}>
                    <Text style={styles.elevatedRiskText}>⚠️ ELEVATED POLICE RISK</Text>
                </View>
            )}

            <EventCardRaceDetails riskLevel={riskLevel} prize={prize} />

            {eventLatitude !== undefined && eventLongitude !== undefined && (
                <GeofencedCheckIn
                    eventId={eventId}
                    eventLatitude={eventLatitude}
                    eventLongitude={eventLongitude}
                />
            )}

            <EventCardFooter
                eventId={eventId}
                attendees={attendees}
                startTime={time}
                eventLatitude={eventLatitude}
                eventLongitude={eventLongitude}
            />

            {/* Decorative "Stitch" corner */}
            <View style={styles.cornerDecor} />
        </TouchableOpacity>
    );
}
