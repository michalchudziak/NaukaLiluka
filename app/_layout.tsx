import { ConvexBetterAuthProvider } from '@convex-dev/better-auth/react';
import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Redirect, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import '@/i18n/i18n';
import { AppBootstrapProvider } from '@/providers/app-bootstrap-provider';
import { authClient } from '@/services/auth-client';
import { getConvexClient } from '@/services/convex';
import { hasCompletedOnboarding } from '@/services/onboarding-storage';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    'Baloo2-ExtraBold': require('../assets/fonts/Baloo2_800ExtraBold.ttf'),
    'Baloo2-SemiBold': require('../assets/fonts/Baloo2_600SemiBold.ttf'),
    'Nunito-Regular': require('../assets/fonts/Nunito_400Regular.ttf'),
  });

  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);

  useEffect(() => {
    hasCompletedOnboarding().then(setOnboardingDone);
  }, []);

  if (!loaded || onboardingDone === null) {
    return null;
  }

  return (
    <ConvexBetterAuthProvider client={getConvexClient()} authClient={authClient}>
      <ThemeProvider value={DefaultTheme}>
        <AppBootstrapProvider>
          <Stack>
            <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(protected)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
          </Stack>
          {!onboardingDone && <Redirect href="/(onboarding)/welcome" />}
          <StatusBar style="dark" />
        </AppBootstrapProvider>
      </ThemeProvider>
    </ConvexBetterAuthProvider>
  );
}
