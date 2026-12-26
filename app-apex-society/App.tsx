import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DarkTheme, LinkingOptions } from '@react-navigation/native';
import * as Linking from 'expo-linking';
import { EventProvider } from './src/context/EventContext';
import { HazardProvider } from './src/context/HazardContext';
import { ReputationProvider } from './src/context/ReputationContext';
import { AuthProvider } from './src/context/AuthContext';
import { ConvoyProvider } from './src/context/ConvoyContext';
import { DriveHistoryProvider } from './src/context/DriveHistoryContext';
import { UIProvider } from './src/context/UIContext';
import { FriendProvider } from './src/context/FriendContext';
import { TurfProvider } from './src/context/TurfContext';
import { CrewProvider } from './src/context/CrewContext';
import { MOCK_FRIENDS } from './src/data/mockExtra';
import AppNavigator from './src/navigation/AppNavigator';
import GlobalAlert from './src/components/GlobalAlert';
import NotificationToast from './src/components/NotificationToast';
import { useFonts, Oswald_400Regular, Oswald_700Bold } from '@expo-google-fonts/oswald';
import { Roboto_400Regular, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { theme } from './src/theme';
import { RootStackParamList } from './src/navigation/types';
import metadata from './src/constants/metadata.json';

const linking: LinkingOptions<RootStackParamList> = {
    prefixes: [Linking.createURL('/'), metadata.homepage],
    config: {
        screens: {
            Main: {
                screens: {
                    Map: 'map',
                    Events: 'events',
                    Menu: 'menu',
                    Crews: 'crews',
                    Profile: 'profile',
                },
            },
            CreateEvent: 'create-event',
        },
    },
};

export default function App() {
    const [fontsLoaded, fontError] = useFonts({
        Oswald_400Regular,
        Oswald_700Bold,
        Roboto_400Regular,
        Roboto_700Bold,
    });

    // A font that fails to load must not hide the app: it renders with the system font instead.
    if (!fontsLoaded && !fontError) {
        return null;
    }

    const customTheme = {
        ...DarkTheme,
        colors: {
            ...DarkTheme.colors,
            background: theme.colors.background,
            primary: theme.colors.primary,
            card: theme.colors.card,
            text: theme.colors.text,
            border: theme.colors.border,
        },
    };

    return (
        <SafeAreaProvider>
            <AuthProvider>
                <UIProvider>
                    <EventProvider>
                        <HazardProvider>
                            <ReputationProvider>
                                <ConvoyProvider>
                                    <DriveHistoryProvider>
                                        <TurfProvider>
                                            <CrewProvider>
                                                <FriendProvider initialFriends={MOCK_FRIENDS}>
                                                    <NavigationContainer
                                                        theme={customTheme}
                                                        linking={linking}
                                                    >
                                                        <StatusBar style="light" />
                                                        <AppNavigator />
                                                        <GlobalAlert />
                                                        <NotificationToast />
                                                    </NavigationContainer>
                                                </FriendProvider>
                                            </CrewProvider>
                                        </TurfProvider>
                                    </DriveHistoryProvider>
                                </ConvoyProvider>
                            </ReputationProvider>
                        </HazardProvider>
                    </EventProvider>
                </UIProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
