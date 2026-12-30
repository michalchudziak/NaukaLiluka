import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SwitchSetting } from '@/components/settings/SwitchSetting';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { useAppSettings, useSettingsActions } from '@/hooks/useSettings';
import { useTranslation } from '@/hooks/useTranslation';

export default function ReadingBooksSettingsScreen() {
  const { t } = useTranslation();
  const tabBarHeight = useBottomTabBarHeight();
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const { reading } = useAppSettings();
  const { updateReadingBooksAllowAll } = useSettingsActions();

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: metrics.screenPadding,
            maxWidth: metrics.maxContentWidth,
            paddingBottom: tabBarHeight + spacing.sm,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <ThemedText style={styles.sectionDescription}>
            {t('settings.reading.booksDescription')}
          </ThemedText>

          <View style={styles.settingsContent}>
            <SwitchSetting
              label={t('settings.reading.allowAllBooks')}
              description={t('settings.reading.allowAllBooksDescription')}
              value={reading.books.allowAllBooks}
              onValueChange={updateReadingBooksAllowAll}
            />
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: KittyTheme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    width: '100%',
    alignSelf: 'center',
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  section: {
    marginTop: spacing.md,
  },
  sectionDescription: {
    ...kittyTypography.body,
    fontSize: 14,
    color: KittyTheme.colors.textMuted,
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    lineHeight: 20,
  },
  settingsContent: {
    backgroundColor: KittyTheme.colors.card,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    borderRadius: KittyTheme.radius.lg,
    overflow: 'hidden',
    ...kittySoftShadow,
  },
});
