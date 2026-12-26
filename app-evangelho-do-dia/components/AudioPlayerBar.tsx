import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ThemeColors } from '../theme';
import type { NarrationState } from '../services/narration';

interface Props {
  narration: NarrationState;
  rate: number;
  theme: ThemeColors;
  onTogglePlay: () => void;
  onStop: () => void;
  onChangeRate: () => void;
}

export const AudioPlayerBar: React.FC<Props> = ({
  narration,
  rate,
  theme,
  onTogglePlay,
  onStop,
  onChangeRate,
}) => {
  const isPlaying = narration.status === 'playing';
  const isPaused = narration.status === 'paused';
  const position = `trecho ${narration.part} de ${narration.total}`;

  const bar1 = useRef(new Animated.Value(0.25)).current;
  const bar2 = useRef(new Animated.Value(0.58)).current;
  const bar3 = useRef(new Animated.Value(0.33)).current;
  const bar4 = useRef(new Animated.Value(0.67)).current;

  useEffect(() => {
    const useNativeDriver = Platform.OS !== 'web';
    let animLoop: Animated.CompositeAnimation | null = null;

    if (isPlaying) {
      animLoop = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(bar1, { toValue: 0.75, duration: 250, useNativeDriver }),
            Animated.timing(bar1, { toValue: 0.17, duration: 250, useNativeDriver }),
          ]),
          Animated.sequence([
            Animated.timing(bar2, { toValue: 0.25, duration: 200, useNativeDriver }),
            Animated.timing(bar2, { toValue: 0.92, duration: 200, useNativeDriver }),
          ]),
          Animated.sequence([
            Animated.timing(bar3, { toValue: 1, duration: 300, useNativeDriver }),
            Animated.timing(bar3, { toValue: 0.33, duration: 300, useNativeDriver }),
          ]),
          Animated.sequence([
            Animated.timing(bar4, { toValue: 0.21, duration: 220, useNativeDriver }),
            Animated.timing(bar4, { toValue: 0.83, duration: 220, useNativeDriver }),
          ]),
        ])
      );
      animLoop.start();
    } else {
      Animated.parallel([
        Animated.timing(bar1, { toValue: 0.25, duration: 200, useNativeDriver }),
        Animated.timing(bar2, { toValue: 0.42, duration: 200, useNativeDriver }),
        Animated.timing(bar3, { toValue: 0.25, duration: 200, useNativeDriver }),
        Animated.timing(bar4, { toValue: 0.42, duration: 200, useNativeDriver }),
      ]).start();
    }

    return () => {
      animLoop?.stop();
    };
  }, [isPlaying, bar1, bar2, bar3, bar4]);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.surface,
          borderColor: theme.surfaceBorder,
          shadowColor: theme.isDark ? '#000' : theme.gold,
        },
      ]}
    >
      <View style={styles.leftSection}>
        <TouchableOpacity
          onPress={onTogglePlay}
          style={styles.playButtonWrapper}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pausar narração' : isPaused ? 'Continuar narração' : 'Ouvir Evangelho'}
        >
          <LinearGradient
            colors={theme.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.playButton}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={18}
              color={theme.onGold}
              style={isPlaying ? {} : { marginLeft: 2 }}
            />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.textDetails}>
          <Text style={[styles.playerTitle, { color: theme.textPrimary }]}>
            {isPlaying ? 'Ouvindo a Palavra' : isPaused ? 'Narração pausada' : 'Narração em Áudio'}
          </Text>
          <Text style={[styles.playerSubtitle, { color: theme.textSecondary }]}>
            {isPlaying
              ? `Leitura no ${position}`
              : isPaused
                ? `Continua no ${position}`
                : 'Toque para ouvir o Evangelho'}
          </Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        {/* Animated sound wave bars */}
        <View style={styles.soundWaveWrapper} accessible={false}>
          <Animated.View
            style={[
              styles.waveBar,
              { backgroundColor: theme.gold, transform: [{ scaleY: bar1 }] },
            ]}
          />
          <Animated.View
            style={[
              styles.waveBar,
              { backgroundColor: theme.gold, transform: [{ scaleY: bar2 }] },
            ]}
          />
          <Animated.View
            style={[
              styles.waveBar,
              { backgroundColor: theme.gold, transform: [{ scaleY: bar3 }] },
            ]}
          />
          <Animated.View
            style={[
              styles.waveBar,
              { backgroundColor: theme.gold, transform: [{ scaleY: bar4 }] },
            ]}
          />
        </View>

        {/* Speed toggle */}
        <TouchableOpacity
          onPress={onChangeRate}
          style={[styles.chipButton, { backgroundColor: theme.surfaceVariant }]}
          accessibilityRole="button"
          accessibilityLabel={`Alterar velocidade do áudio, atual ${rate}x`}
        >
          <Text style={[styles.chipText, { color: theme.textPrimary }]}>{rate}x</Text>
        </TouchableOpacity>

        {(isPlaying || isPaused) && (
          <TouchableOpacity
            onPress={onStop}
            style={[styles.stopButton, { backgroundColor: theme.errorBackground }]}
            accessibilityRole="button"
            accessibilityLabel="Interromper áudio"
            hitSlop={10}
          >
            <Ionicons name="stop" size={14} color={theme.error} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  playButtonWrapper: {
    borderRadius: 22,
    shadowColor: '#C59A27',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textDetails: {
    marginLeft: 12,
    flex: 1,
  },
  playerTitle: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  playerSubtitle: {
    fontSize: 11,
    marginTop: 2,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  soundWaveWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    width: 28,
    justifyContent: 'space-between',
    marginRight: 4,
  },
  waveBar: {
    width: 3,
    height: 24,
    borderRadius: 2,
  },
  chipButton: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    minWidth: 44,
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  stopButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
