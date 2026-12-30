import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { NumberInput } from '@/components/settings/NumberInput';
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

function PreviewText({ spacing }: { spacing: number }) {
  const { t } = useTranslation();
  const spaces = ' '.repeat(spacing);
  const previewText = ['To', 'jest', 'przykładowy', 'tekst'].join(spaces);

  return (
    <View style={styles.previewContainer}>
      <ThemedText style={styles.previewLabel}>
        {t('settings.reading.wordSpacingPreview')}
      </ThemedText>
      <View style={styles.previewBox}>
        <ThemedText style={styles.previewText}>{previewText}</ThemedText>
      </View>
    </View>
  );
}

export default function WordSpacingSettingsScreen() {
  const { t } = useTranslation();
  const tabBarHeight = useBottomTabBarHeight();
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const { reading } = useAppSettings();
  const { updateReadingWordSpacing } = useSettingsActions();

  const wordSpacing = reading.wordSpacing ?? 1;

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
            {t('settings.reading.wordSpacingDescription')}
          </ThemedText>

          <View style={styles.settingsContent}>
            <NumberInput
              label={t('settings.reading.wordSpacing')}
              value={wordSpacing}
              onChangeValue={updateReadingWordSpacing}
              min={1}
              max={10}
              suffix="x"
            />
          </View>

          <PreviewText spacing={wordSpacing} />

          <ThemedText style={styles.hint}>{t('settings.reading.wordSpacingHint')}</ThemedText>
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
  hint: {
    ...kittyTypography.body,
    fontSize: 13,
    color: KittyTheme.colors.textMuted,
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    lineHeight: 18,
  },
  previewContainer: {
    marginTop: spacing.xl,
    marginHorizontal: spacing.md,
  },
  previewLabel: {
    ...kittyTypography.body,
    fontSize: 14,
    color: KittyTheme.colors.textMuted,
    marginBottom: spacing.md,
  },
  previewBox: {
    backgroundColor: KittyTheme.colors.cardMuted,
    borderRadius: KittyTheme.radius.md,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: KittyTheme.colors.border,
  },
  previewText: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    color: KittyTheme.colors.title,
  },
});
