import { Tabs } from 'expo-router';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { HapticTab } from '@/components/HapticTab';
import { ThemedTitle } from '@/components/ThemedTitle';
import { TabIcon } from '@/components/ui/TabIcon';
import {
  getKittyMetrics,
  KittyTheme,
  kittyShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { useTranslation } from '@/hooks/useTranslation';

const MAX_TAB_BAR_WIDTH = 600;

const icons = {
  day: require('@/assets/images/icons/day.png'),
  reading: require('@/assets/images/icons/reading.png'),
  math: require('@/assets/images/icons/math.png'),
  drawings: require('@/assets/images/icons/drawings.png'),
  settings: require('@/assets/images/icons/settings.png'),
};

export default function TabLayout() {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const isTablet = metrics.isTablet;
  const tabBarInset = isTablet ? Math.max(spacing.xl, (width - MAX_TAB_BAR_WIDTH) / 2) : spacing.xl;

  return (
    <Tabs
      initialRouteName="my-day"
      screenOptions={{
        sceneStyle: {
          backgroundColor: KittyTheme.colors.background,
        },
        tabBarActiveTintColor: KittyTheme.colors.primaryStrong,
        tabBarInactiveTintColor: KittyTheme.colors.textMuted,
        headerShown: false,
        headerShadowVisible: false,
        headerStyle: { backgroundColor: KittyTheme.colors.background },
        headerTitleAlign: 'center',
        headerTintColor: KittyTheme.colors.primaryStrong,
        headerTitle: ({ children }) => <ThemedTitle>{children}</ThemedTitle>,
        tabBarButton: HapticTab,
        tabBarHideOnKeyboard: true,
        tabBarStyle: [
          styles.tabBarBase,
          isTablet ? styles.tabBarTablet : styles.tabBarPhone,
          {
            position: 'absolute' as const,
            left: tabBarInset,
            right: tabBarInset,
            bottom: 10,
            borderRadius: 30,
            overflow: 'hidden' as const,
          },
        ],
        tabBarLabelStyle: isTablet ? styles.tabLabelTablet : styles.tabLabelPhone,
        tabBarItemStyle: isTablet ? styles.tabItemTablet : styles.tabItemPhone,
      }}
    >
      <Tabs.Screen name="index" options={{ href: null }} />
      <Tabs.Screen
        name="my-day"
        options={{
          headerShown: true,
          title: t('tabs.myDay'),
          tabBarIcon: ({ focused }) => <TabIcon source={icons.day} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="reading"
        options={{
          title: t('tabs.reading'),
          tabBarIcon: ({ focused }) => <TabIcon source={icons.reading} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="math"
        options={{
          title: t('tabs.math'),
          tabBarIcon: ({ focused }) => <TabIcon source={icons.math} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="drawings"
        options={{
          headerShown: true,
          title: t('tabs.pictures'),
          tabBarIcon: ({ focused }) => <TabIcon source={icons.drawings} focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tabs.settings'),
          tabBarIcon: ({ focused }) => <TabIcon source={icons.settings} focused={focused} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarBase: {
    marginHorizontal: spacing.xl,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.tabSurface,
    ...kittyShadow,
  },
  tabBarPhone: {
    height: 78,
    paddingTop: 8,
    paddingBottom: 12,
  },
  tabBarTablet: {
    height: 92,
    paddingTop: 10,
    paddingBottom: 14,
  },
  tabLabelPhone: {
    ...kittyTypography.heading,
    fontSize: 11,
    lineHeight: 17,
  },
  tabLabelTablet: {
    ...kittyTypography.heading,
    fontSize: 13,
    lineHeight: 20,
  },
  tabItemPhone: {
    paddingVertical: 2,
  },
  tabItemTablet: {
    paddingVertical: 4,
  },
});
