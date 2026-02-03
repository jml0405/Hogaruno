import { Inter_400Regular, Inter_500Medium, Inter_700Bold, useFonts } from '@expo-google-fonts/inter';
import { Stack, useRootNavigationState, useRouter, useSegments } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from "react";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";
import "../lib/i18n";
import { useAuthStore } from "../lib/store";
import theme from "../lib/theme";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { isAuthenticated, isLoading, hasBuilding, user } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_700Bold,
  });

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (fontsLoaded) {
      setIsMounted(true);
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  useEffect(() => {
    if (isLoading || !navigationState?.key || !isMounted || !fontsLoaded) return;

    const inAuthGroup = segments[0] === '(auth)';
    const isWelcomeScreen = segments[0] === 'welcome';
    const isAdminWelcomeScreen = segments[0] === 'admin-welcome';
    const isCreateBuildingScreen = segments[0] === 'create-building';
    const isAdmin = user?.role === 'admin';

    const timeout = setTimeout(() => {
      if (!isLoading) {
        if (isAuthenticated) {
          // If authenticated, go to tabs (home)
          if (isAdmin && !hasBuilding && !isAdminWelcomeScreen && !isCreateBuildingScreen) {
            // Authenticated admin without building -> go to admin welcome
            router.replace('/admin-welcome');
          } else if (hasBuilding && (inAuthGroup || isWelcomeScreen || isAdminWelcomeScreen)) {
            // Authenticated with building but on auth/welcome screens -> go to tabs
            router.replace('/(tabs)');
          } else if (!isAdmin && !hasBuilding) {
            // Authenticated user without building -> go to JOIN building
            const isJoinScreen = segments[0] === 'join-building';
            if (!isJoinScreen) {
              router.replace('/join-building');
            }
          }
        } else {
          // If NOT authenticated, go to WELCOME screen
          if (!inAuthGroup && !isWelcomeScreen) {
            router.replace('/welcome');
          }
        }
      }
    }, 100);

    return () => clearTimeout(timeout);
  }, [isAuthenticated, segments, isLoading, navigationState?.key, isMounted, fontsLoaded, hasBuilding, user?.role]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider theme={theme}>
        <SafeAreaProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </SafeAreaProvider>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
