import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './EventCardActionButtonsStyles';

interface EventCardActionButtonsProps {
    isLive: boolean;
    rsvp: boolean;
    onFastTrackPress: () => void;
    onRsvpPress: () => void;
    onDroneReconPress?: () => void;
    onShowAndShinePress?: () => void;
}

export default function EventCardActionButtons({
    isLive,
    rsvp,
    onFastTrackPress,
    onRsvpPress,
    onDroneReconPress,
    onShowAndShinePress,
}: EventCardActionButtonsProps) {
    return (
        <View style={styles.actionButtons}>
            {onShowAndShinePress && (
                <TouchableOpacity
                    accessibilityRole="button"
                    style={styles.showAndShineButton}
                    onPress={onShowAndShinePress}
                >
                    <Text style={styles.showAndShineText}>VOTAR</Text>
                </TouchableOpacity>
            )}
            {onDroneReconPress && (
                <TouchableOpacity
                    accessibilityRole="button"
                    style={styles.droneButton}
                    onPress={onDroneReconPress}
                >
                    <Text style={styles.droneText}>RECON</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity
                accessibilityRole="button"
                style={styles.fastTrackButton}
                onPress={onFastTrackPress}
            >
                <Text style={styles.fastTrackText}>PASS</Text>
            </TouchableOpacity>
            <TouchableOpacity
                accessibilityRole="button"
                style={[
                    styles.rsvpButton,
                    isLive && styles.liveButton,
                    rsvp && !isLive && styles.rsvpButtonActive,
                ]}
                onPress={onRsvpPress}
            >
                <Text
                    style={[
                        styles.rsvpText,
                        isLive && styles.liveText,
                        rsvp && !isLive && styles.rsvpTextActive,
                    ]}
                >
                    {isLive
                        ? rsvp
                            ? 'CHECKED-IN'
                            : 'CHECK-IN (LIVE)'
                        : rsvp
                          ? 'CONFIRMADO'
                          : 'PARTICIPAR'}
                </Text>
            </TouchableOpacity>
        </View>
    );
}
