import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Slot, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme, ActivityIndicator, View } from 'react-native';
import { useEffect } from 'react';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { AuthProvider, useAuth } from '@/hooks/AuthContext';

import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

function NavigationGuard() {
    const { session, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        SplashScreen.hideAsync();

        const inAuthGroup = segments[0] === '(auth)';

        if (!session && !inAuthGroup) {
            // Non connecté -> redirection vers le groupe (auth)
            router.replace('/login');
        } else if (session && inAuthGroup && segments[1] !== 'reset-password') {
            // Connecté (ou inscrit) -> redirection vers l'application
            router.replace('/');
        }
    }, [session, loading, segments]);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    return <Slot />;
}


export default function TabLayout() {
    const colorScheme = useColorScheme();
    return (
        <AuthProvider>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
                <NavigationGuard />
            </ThemeProvider>
        </AuthProvider>
    );
}
