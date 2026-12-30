import { Stack } from 'expo-router';
import { ThemedTitle } from '@/components/ThemedTitle';
import { KittyTheme } from '@/constants/KittyTheme';
import { useTranslation } from '@/hooks/useTranslation';

export default function MathLayout() {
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
      <Stack.Screen name="index" options={{ title: t('tabs.math') }} />
      <Stack.Screen name="sets" />
      <Stack.Screen name="equations" />
    </Stack>
  );
}
