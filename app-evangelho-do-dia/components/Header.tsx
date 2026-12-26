import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts, ThemeColors } from '../theme';
import { TabType } from '../types/gospel';
import { Logo } from './Logo';

interface Props {
  theme: ThemeColors;
  currentTab: TabType;
  dayOffset: number;
  formattedDate: string;
  favoritesCount: number;
  themeModeLabel: string;
  isSystemTheme: boolean;
  onSelectTab: (tab: TabType) => void;
  onSelectDayOffset: (offset: number) => void;
  onToggleTheme: () => void;
  onOpenFontSize: () => void;
}

export const Header: React.FC<Props> = ({
  theme,
  currentTab,
  dayOffset,
  formattedDate,
  favoritesCount,
  themeModeLabel,
  isSystemTheme,
  onSelectTab,
  onSelectDayOffset,
  onToggleTheme,
  onOpenFontSize,
}) => {
  // No celular, ícone e texto lado a lado não cabem nas quatro abas.
  const isPhone = useWindowDimensions().width < 520;
  // O ano só aparece em passagens salvas de outro ano; com ele, a data não cabe no celular.
  const shortDate = formattedDate.replace(` de ${new Date().getFullYear()}`, '');

  return (
    <View style={styles.container}>
      {/* Top sacred navbar */}
      <View style={styles.topRow}>
        <View style={styles.titleGroup}>
          <View style={[styles.crossBadge, { backgroundColor: theme.accentSoft }]}>
            <Logo size={44} />
          </View>
          <View style={styles.titleText}>
            <Text style={[styles.appTitle, { color: theme.textPrimary }]}>Evangelho do Dia</Text>
            <Text style={[styles.appSubtitle, { color: theme.textGold }]}>{shortDate}</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={onOpenFontSize}
            style={[styles.headerBtn, { backgroundColor: theme.surfaceVariant }]}
            accessibilityRole="button"
            accessibilityLabel="Ajustar tamanho da fonte"
          >
            <Ionicons name="text" size={17} color={theme.textPrimary} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleTheme}
            style={[styles.headerBtn, { backgroundColor: theme.surfaceVariant }]}
            accessibilityRole="button"
            accessibilityLabel={`${themeModeLabel}. Toque para mudar`}
          >
            <Ionicons
              name={isSystemTheme ? 'contrast-outline' : theme.isDark ? 'moon-outline' : 'sunny-outline'}
              size={17}
              color={theme.gold}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Day offset navigator (Ontem / Hoje / Amanhã) */}
      <View style={styles.daySelectorRow}>
        {[
          { label: 'Ontem', offset: -1 },
          { label: 'Hoje', offset: 0 },
          { label: 'Amanhã', offset: 1 },
        ].map((item) => {
          const isSelected = dayOffset === item.offset;
          return (
            <TouchableOpacity
              key={item.offset}
              onPress={() => onSelectDayOffset(item.offset)}
              style={[
                styles.dayPill,
                {
                  backgroundColor: isSelected ? theme.gold : theme.surfaceVariant,
                },
              ]}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`Ver leitura de ${item.label.toLowerCase()}`}
            >
              <Text
                style={[
                  styles.dayPillText,
                  {
                    color: isSelected ? theme.onGold : theme.textSecondary,
                    fontWeight: isSelected ? '700' : '500',
                  },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Main Tab Segmented Bar */}
      <View
        style={[
          styles.tabBar,
          {
            backgroundColor: theme.surface,
            borderColor: theme.surfaceBorder,
          },
        ]}
        accessibilityRole="tablist"
      >
        {[
          { key: 'gospel' as TabType, label: 'Evangelho', icon: 'book-outline' },
          { key: 'reflection' as TabType, label: 'Meditação', icon: 'sparkles-outline' },
          { key: 'prayer' as TabType, label: 'Oração', icon: 'heart-outline' },
          {
            key: 'favorites' as TabType,
            label: 'Salvos',
            icon: 'bookmark-outline',
            badge: favoritesCount,
          },
        ].map((tab) => {
          const isActive = currentTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => onSelectTab(tab.key)}
              style={[
                styles.tabItem,
                isPhone && styles.tabItemStacked,
                isActive && {
                  backgroundColor: theme.accentSoft,
                  borderBottomColor: theme.gold,
                  borderBottomWidth: 2,
                },
              ]}
              activeOpacity={0.7}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={
                tab.badge && tab.badge > 0 ? `${tab.label}, ${tab.badge} salvos` : tab.label
              }
            >
              <View style={styles.tabIconWrapper}>
                <Ionicons
                  name={tab.icon as any}
                  size={isPhone ? 20 : 16}
                  color={isActive ? theme.gold : theme.textMuted}
                />
                {tab.badge && tab.badge > 0 ? (
                  <View style={[styles.badgeCount, { backgroundColor: theme.gold }]}>
                    <Text style={[styles.badgeCountText, { color: theme.onGold }]}>
                      {tab.badge}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive ? theme.textPrimary : theme.textMuted,
                    fontWeight: isActive ? '700' : '500',
                  },
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 10,
    marginBottom: 20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  crossBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  titleText: {
    flex: 1,
    marginRight: 8,
  },
  appTitle: {
    fontSize: 22,
    letterSpacing: 0.3,
    fontFamily: fonts.readingBold,
  },
  appSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  daySelectorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 16,
  },
  dayPill: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 22,
    minHeight: 44,
    justifyContent: 'center',
  },
  dayPillText: {
    fontSize: 13,
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    minHeight: 44,
    gap: 6,
  },
  tabItemStacked: {
    flexDirection: 'column',
    paddingVertical: 9,
    gap: 4,
  },
  tabIconWrapper: {
    position: 'relative',
  },
  badgeCount: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  badgeCountText: {
    fontSize: 9,
    fontWeight: '800',
  },
  tabLabel: {
    fontSize: 13,
    letterSpacing: 0.2,
  },
});
