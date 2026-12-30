import { Stack } from 'expo-router';
import { ThemedTitle } from '@/components/ThemedTitle';
import { KittyTheme } from '@/constants/KittyTheme';
import { useTranslation } from '@/hooks/useTranslation';

export default function SettingsLayout() {
  const { t } = useTranslation();

  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: { backgroundColor: KittyTheme.colors.background },
        headerTitleAlign: 'center',
        headerBackButtonDisplayMode: 'minimal',
        headerTintColor: KittyTheme.colors.primaryStrong,
        headerTitle: ({ children }) => <ThemedTitle>{children}</ThemedTitle>,
      }}
    >
      <Stack.Screen name="index" options={{ title: t('tabs.settings') }} />
      <Stack.Screen name="child-profile" options={{ title: t('settings.childProfile.manage') }} />
      <Stack.Screen name="reading-norep" options={{ title: t('settings.reading.noRepSettings') }} />
      <Stack.Screen
        name="reading-interval"
        options={{ title: t('settings.reading.intervalSettings') }}
      />
      <Stack.Screen name="reading-books" options={{ title: t('settings.reading.booksSettings') }} />
      <Stack.Screen name="account" options={{ title: t('settings.account.manage') }} />
      <Stack.Screen name="drawings" options={{ title: t('settings.drawings.settings') }} />
      <Stack.Screen name="math" options={{ title: t('settings.math.settings') }} />
      <Stack.Screen
        name="word-spacing"
        options={{ title: t('settings.reading.wordSpacingSettings') }}
      />
    </Stack>
  );
}
