import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NumberInput } from '@/components/settings/NumberInput';
import { ThemedText } from '@/components/ThemedText';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { useAppSettings, useSettingsActions } from '@/hooks/useSettings';
import { useTranslation } from '@/hooks/useTranslation';
import { DAILY_COMMITMENT_OPTIONS, type DailyCommitmentMinutes } from '@/shared/dailyCommitment';

export default function ChildProfileSettingsScreen() {
  const { t } = useTranslation();
  const bottomTabBarHeight = useBottomTabBarHeight();
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const settings = useAppSettings();
  const { completeOnboardingProfile } = useSettingsActions();
  const childAgeMonths = settings.onboarding.childAgeMonths ?? 12;
  const selectedCommitment = settings.onboarding.dailyCommitmentMinutes ?? 15;

  const updateProfile = (nextAgeMonths: number, nextCommitment: DailyCommitmentMinutes) => {
    if (
      nextAgeMonths === settings.onboarding.childAgeMonths &&
      nextCommitment === settings.onboarding.dailyCommitmentMinutes
    ) {
      return;
    }

    completeOnboardingProfile(nextAgeMonths, nextCommitment);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: metrics.screenPadding,
            maxWidth: metrics.maxContentWidth,
            paddingBottom: bottomTabBarHeight + spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText style={[styles.pageTitle, metrics.isTablet && styles.pageTitleTablet]}>
          {t('settings.childProfile.title')}
        </ThemedText>
        <ThemedText style={styles.pageDescription}>
          {t('settings.childProfile.description')}
        </ThemedText>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>{t('profileSetup.ageTitle')}</ThemedText>
            <ThemedText style={styles.sectionDescription}>
              {t('profileSetup.ageDescription')}
            </ThemedText>
          </View>

          <NumberInput
            label={t('profileSetup.ageLabel')}
            value={childAgeMonths}
            onChangeValue={(value) => updateProfile(value, selectedCommitment)}
            min={0}
            max={144}
            suffix={t('profileSetup.ageSuffix')}
          />
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>{t('profileSetup.commitmentTitle')}</ThemedText>
            <ThemedText style={styles.sectionDescription}>
              {t('profileSetup.commitmentDescription')}
            </ThemedText>
          </View>

          <View style={styles.options}>
            {DAILY_COMMITMENT_OPTIONS.map((minutes) => {
              const isSelected = selectedCommitment === minutes;

              return (
                <Pressable
                  key={minutes}
                  style={({ pressed }) => [
                    styles.optionCard,
                    isSelected && styles.optionCardSelected,
                    pressed && styles.optionCardPressed,
                  ]}
                  onPress={() => updateProfile(childAgeMonths, minutes)}
                >
                  <View style={styles.optionHeader}>
                    <ThemedText style={styles.optionTitle}>
                      {t('profileSetup.optionTitle', { minutes })}
                    </ThemedText>
                    {isSelected ? (
                      <View style={styles.optionBadge}>
                        <ThemedText style={styles.optionBadgeText}>
                          {t('profileSetup.selected')}
                        </ThemedText>
                      </View>
                    ) : null}
                  </View>
                  <ThemedText style={styles.optionBody}>
                    {t(`profileSetup.commitmentOptions.${minutes}`)}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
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
    paddingTop: spacing.md,
    gap: spacing.xl,
  },
  pageTitle: {
    ...kittyTypography.display,
    fontSize: 30,
    lineHeight: 45,
    color: KittyTheme.colors.title,
  },
  pageTitleTablet: {
    fontSize: 38,
    lineHeight: 57,
  },
  pageDescription: {
    ...kittyTypography.body,
    fontSize: 15,
    lineHeight: 22,
    color: KittyTheme.colors.textMuted,
  },
  card: {
    borderRadius: KittyTheme.radius.xl,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.lg,
    gap: spacing.lg,
    ...kittySoftShadow,
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  sectionTitle: {
    ...kittyTypography.heading,
    fontSize: 20,
    lineHeight: 30,
    color: KittyTheme.colors.title,
  },
  sectionDescription: {
    ...kittyTypography.body,
    fontSize: 14,
    lineHeight: 20,
    color: KittyTheme.colors.textMuted,
  },
  options: {
    gap: spacing.md,
  },
  optionCard: {
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.surface,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  optionCardSelected: {
    borderColor: KittyTheme.colors.primaryStrong,
    backgroundColor: KittyTheme.colors.primarySoft,
  },
  optionCardPressed: {
    opacity: 0.85,
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionTitle: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    color: KittyTheme.colors.title,
    flex: 1,
  },
  optionBadge: {
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.primary,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  optionBadgeText: {
    ...kittyTypography.heading,
    fontSize: 11,
    lineHeight: 17,
    color: KittyTheme.colors.onPrimary,
  },
  optionBody: {
    ...kittyTypography.body,
    fontSize: 14,
    lineHeight: 20,
    color: KittyTheme.colors.textMuted,
  },
});
