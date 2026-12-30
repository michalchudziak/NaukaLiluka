import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GuideCard } from '@/components/GuideCard';
import { StateActionRow } from '@/components/StateActionRow';
import { ThemedText } from '@/components/ThemedText';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { useBookStatus } from '@/hooks/useBooks';
import { useNoRepStatus } from '@/hooks/useNoRep';
import { useTranslation } from '@/hooks/useTranslation';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const guideImage = require('@/assets/images/guides/reading.jpg');

export default function ReadingScreen() {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const { t } = useTranslation();
  const router = useRouter();
  const tabBarHeight = useBottomTabBarHeight();
  const noRepStatus = useNoRepStatus();
  const bookStatus = useBookStatus();
  const isNoRepPathCompleted =
    (noRepStatus?.isWordsCompleted && noRepStatus?.isSentencesCompleted) ?? false;
  const isBookTrackCompleted = bookStatus?.isDayCompleted ?? false;

  const modules = [
    {
      id: 'book-track',
      title: t('reading.bookTrack'),
      isCompleted: isBookTrackCompleted,
      onPress: () => router.push('/reading/book-track'),
    },
    {
      id: 'no-rep-track',
      title: t('reading.noRepeatTrack'),
      isCompleted: isNoRepPathCompleted,
      onPress: () => router.push('/reading/no-rep-track'),
    },
  ] as const;

  const doneCount = modules.filter((module) => module.isCompleted).length;
  const percent = Math.round((doneCount / modules.length) * 100);
  const nextModule = modules.find((module) => !module.isCompleted) ?? modules[0];

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: metrics.screenPadding,
            paddingBottom: tabBarHeight + spacing.lg,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroCard, { maxWidth: metrics.maxContentWidth }]}>
          <View style={styles.heroHeader}>
            <ThemedText style={styles.heroTitle}>{t('myDay.readingSection')}</ThemedText>
            <View style={styles.percentBadge}>
              <ThemedText style={styles.percentBadgeText}>{percent}%</ThemedText>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${percent}%` }]} />
          </View>

          <View style={styles.heroStats}>
            <ThemedText
              style={styles.heroStatsText}
            >{`${doneCount}/2 ${t('myDay.completedLabel')}`}</ThemedText>
            <Pressable style={styles.nextButton} onPress={nextModule.onPress}>
              <ThemedText style={styles.nextButtonText}>{t('myDay.openNextStep')}</ThemedText>
            </Pressable>
          </View>
        </View>

        <GuideCard
          image={guideImage}
          title={t('reading.guideTitle')}
          body={t('reading.guideBody')}
        />

        <View style={[styles.moduleCard, { maxWidth: metrics.maxContentWidth }]}>
          {modules.map((module) => (
            <StateActionRow
              key={module.id}
              title={module.title}
              subtitle={module.isCompleted ? t('myDay.doneStatus') : t('myDay.pendingStatus')}
              isCompleted={module.isCompleted}
              onPress={module.onPress}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: KittyTheme.colors.background,
  },
  content: {
    flexGrow: 1,
    paddingTop: spacing.md,
    width: '100%',
    gap: spacing.lg,
  },
  heroCard: {
    width: '100%',
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.lg,
    gap: spacing.md,
    alignSelf: 'center',
    ...kittySoftShadow,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTitle: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    color: KittyTheme.colors.title,
  },
  percentBadge: {
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.primarySoft,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  percentBadgeText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.primaryStrong,
    fontSize: 14,
    lineHeight: 21,
  },
  progressTrack: {
    width: '100%',
    height: 10,
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.track,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.primary,
  },
  heroStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroStatsText: {
    ...kittyTypography.body,
    color: KittyTheme.colors.textMuted,
    fontSize: 14,
  },
  nextButton: {
    minHeight: 38,
    borderRadius: KittyTheme.radius.sm,
    borderWidth: 1,
    borderColor: KittyTheme.colors.primaryStrong,
    backgroundColor: KittyTheme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  nextButtonText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.onPrimary,
    fontSize: 12,
    lineHeight: 18,
  },
  moduleCard: {
    width: '100%',
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.md,
    gap: spacing.sm,
    alignSelf: 'center',
    ...kittySoftShadow,
  },
});
