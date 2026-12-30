import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { pl } from 'date-fns/locale';
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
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
import { useDrawingsStatus } from '@/hooks/useDrawings';
import { useEquationsStatus, useMathStatus } from '@/hooks/useMath';
import { useNoRepStatus } from '@/hooks/useNoRep';
import { useRoutinePlan } from '@/hooks/useRoutinePlan';
import { useTranslation } from '@/hooks/useTranslation';
import type { RoutineBlockId } from '@/shared/dailyCommitment';

const mascotWave = require('@/assets/images/mascot/wave.png');
const mascotCheer = require('@/assets/images/mascot/cheer.png');

type RoutineItem = {
  id: string;
  blockId: RoutineBlockId;
  title: string;
  isCompleted: boolean;
  onPress: () => void;
};

function RoutineSection({
  title,
  routines,
  badgeVariant,
  showCompleted,
}: {
  title: string;
  routines: RoutineItem[];
  badgeVariant: 'reading' | 'drawings' | 'math';
  showCompleted: boolean;
}) {
  const { t } = useTranslation();
  const items = showCompleted ? routines : routines.filter((r) => !r.isCompleted);

  if (items.length === 0) return null;

  const done = routines.filter((r) => r.isCompleted).length;
  const percent = Math.round((done / routines.length) * 100);

  return (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <ThemedText style={styles.sectionTitle}>{title}</ThemedText>
        <View
          style={[
            styles.sectionPercentBadge,
            badgeVariant === 'reading' && styles.sectionPercentReading,
            badgeVariant === 'drawings' && styles.sectionPercentDrawings,
            badgeVariant === 'math' && styles.sectionPercentMath,
          ]}
        >
          <ThemedText style={styles.sectionPercentText}>{percent}%</ThemedText>
        </View>
      </View>

      <View style={styles.sectionRows}>
        {items.map((routine) => (
          <StateActionRow
            key={routine.id}
            title={routine.title}
            subtitle={routine.isCompleted ? t('myDay.doneStatus') : t('myDay.pendingStatus')}
            isCompleted={routine.isCompleted}
            onPress={routine.onPress}
          />
        ))}
      </View>
    </View>
  );
}

function filterActiveRoutines(
  routines: RoutineItem[],
  isRoutineActive: (blockId: RoutineBlockId) => boolean
) {
  return routines.filter((routine) => isRoutineActive(routine.blockId));
}

export default function MyDayScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation<any>();
  const bottomTabBarHeight = useBottomTabBarHeight();
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const noRepStatus = useNoRepStatus();
  const bookStatus = useBookStatus();
  const drawingsStatus = useDrawingsStatus();
  const { isLoaded: isRoutinePlanLoaded, isRoutineActive } = useRoutinePlan();
  const {
    currentDay,
    hasGraduatedToEquations,
    isSessionCompleted: isMathSessionCompleted,
  } = useMathStatus();
  const { isSessionCompleted: isEqSessionCompleted } = useEquationsStatus();

  const [showCompleted, setShowCompleted] = useState(true);

  const todayLabel = useMemo(() => {
    const formatted = format(new Date(), 'EEEE, d MMMM', { locale: pl });
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }, []);

  // Derived completion state - computed during render, no polling needed.
  // Zustand subscriptions trigger re-renders when store data changes.
  const isNoRepCompleted =
    (noRepStatus?.isWordsCompleted && noRepStatus?.isSentencesCompleted) ?? false;

  const s1 = bookStatus?.sessions.session1;
  const s2 = bookStatus?.sessions.session2;
  const s3 = bookStatus?.sessions.session3;

  const isSession1Completed = s1?.isWordsCompleted ?? false;
  const isSession2Completed = s2?.isWordsCompleted ?? false;
  const isSession3Completed =
    (s3?.isWordsCompleted && (!s3?.hasSentences || s3?.isSentencesCompleted)) ?? false;

  const isDrawingsCompleted = drawingsStatus?.completedToday ?? false;

  const isMathSession1Completed = !hasGraduatedToEquations && isMathSessionCompleted('session1');
  const isMathSession2Completed = !hasGraduatedToEquations && isMathSessionCompleted('session2');
  const isEqSession1Completed = hasGraduatedToEquations && isEqSessionCompleted('session1');
  const isEqSession2Completed = hasGraduatedToEquations && isEqSessionCompleted('session2');

  type TabName = 'my-day' | 'reading' | 'math' | 'drawings' | 'settings';

  const resetToTab = (
    tab: TabName,
    nestedState?: { routes: Array<{ name: string; params?: any }>; index?: number }
  ) => {
    const tabIndexMap: Record<TabName, number> = {
      'my-day': 1,
      reading: 2,
      math: 3,
      drawings: 4,
      settings: 5,
    } as const;

    const routes = [
      { name: 'index' },
      { name: 'my-day' },
      { name: 'reading' as const },
      { name: 'math' as const },
      { name: 'drawings' as const },
      { name: 'settings' as const },
    ].map((r) => {
      if (r.name === tab && nestedState) {
        return { ...r, state: { ...nestedState } } as any;
      }
      return r as any;
    });

    navigation.reset({
      index: 0,
      routes: [
        {
          name: '(tabs)',
          state: {
            index: tabIndexMap[tab],
            routes,
          },
        },
      ],
    });
  };

  const navigateToNoRep = () => {
    resetToTab('reading', {
      routes: [{ name: 'index' }, { name: 'no-rep-track' }],
      index: 1,
    });
  };

  const navigateToBooksDaily = () => {
    resetToTab('reading', {
      routes: [{ name: 'index' }, { name: 'book-track' }, { name: 'books-daily' }],
      index: 1,
    });
  };

  const navigateToDrawings = () => {
    resetToTab('drawings');
  };

  const navigateToSets = () => {
    resetToTab('math', {
      routes: [{ name: 'index' }, { name: 'sets' }],
      index: 1,
    });
  };

  const navigateToEquations = () => {
    resetToTab('math', {
      routes: [{ name: 'index' }, { name: 'equations' }],
      index: 1,
    });
  };

  const readingRoutines = filterActiveRoutines(
    [
      {
        id: 'routine-1',
        blockId: 'noRep',
        title: t('myDay.routine1'),
        isCompleted: isNoRepCompleted,
        onPress: navigateToNoRep,
      },
      {
        id: 'routine-2',
        blockId: 'bookSession1',
        title: t('myDay.routine2'),
        isCompleted: isSession1Completed,
        onPress: navigateToBooksDaily,
      },
      {
        id: 'routine-3',
        blockId: 'bookSession2',
        title: t('myDay.routine3'),
        isCompleted: isSession2Completed,
        onPress: navigateToBooksDaily,
      },
      {
        id: 'routine-4',
        blockId: 'bookSession3',
        title: t('myDay.routine4'),
        isCompleted: isSession3Completed,
        onPress: navigateToBooksDaily,
      },
    ],
    isRoutineActive
  );

  const drawingRoutines = filterActiveRoutines(
    [
      {
        id: 'routine-5',
        blockId: 'drawings',
        title: t('myDay.routine5'),
        isCompleted: isDrawingsCompleted,
        onPress: navigateToDrawings,
      },
    ],
    isRoutineActive
  );

  const mathRoutines = hasGraduatedToEquations
    ? filterActiveRoutines(
        [
          {
            id: 'eq-session-1',
            blockId: 'mathSession1',
            title: t('myDay.equationsSet1'),
            isCompleted: isEqSession1Completed,
            onPress: navigateToEquations,
          },
          {
            id: 'eq-session-2',
            blockId: 'mathSession2',
            title: t('myDay.equationsSet2'),
            isCompleted: isEqSession2Completed,
            onPress: navigateToEquations,
          },
        ],
        isRoutineActive
      )
    : filterActiveRoutines(
        [
          {
            id: 'math-session-1',
            blockId: 'mathSession1',
            title: t('myDay.mathSet1'),
            isCompleted: isMathSession1Completed,
            onPress: navigateToSets,
          },
          {
            id: 'math-session-2',
            blockId: 'mathSession2',
            title: t('myDay.mathSet2'),
            isCompleted: isMathSession2Completed,
            onPress: navigateToSets,
          },
        ],
        isRoutineActive
      );

  const allRoutines = [...readingRoutines, ...drawingRoutines, ...mathRoutines];
  const completedCount = allRoutines.filter((r) => r.isCompleted).length;
  const totalCount = allRoutines.length;
  const remainingCount = totalCount - completedCount;
  const completionPercent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const nextRoutine = allRoutines.find((r) => !r.isCompleted) ?? null;

  if (!isRoutinePlanLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={[styles.canvas, { paddingHorizontal: metrics.screenPadding }]}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            {
              gap: metrics.sectionGap,
              maxWidth: metrics.maxContentWidth,
              paddingBottom: bottomTabBarHeight + spacing.md,
            },
          ]}
        >
          <View style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <Image
                source={nextRoutine ? mascotWave : mascotCheer}
                style={metrics.isTablet ? styles.mascotTablet : styles.mascot}
                resizeMode="contain"
                accessible={false}
              />
              <View style={styles.heroHeaderCopy}>
                <ThemedText
                  style={styles.heroTitle}
                >{`${t('tabs.myDay')} · ${todayLabel}`}</ThemedText>
                <ThemedText style={styles.heroSubtitle}>
                  {nextRoutine
                    ? t('myDay.nextStep', { title: nextRoutine.title })
                    : t('myDay.allDone')}
                </ThemedText>
              </View>
              <View style={styles.heroPercentBadge}>
                <ThemedText style={styles.heroPercentText}>{completionPercent}%</ThemedText>
              </View>
            </View>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${completionPercent}%` }]} />
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statCard}>
                <ThemedText
                  style={styles.statValue}
                >{`${completedCount}/${totalCount}`}</ThemedText>
                <ThemedText style={styles.statLabel}>{t('myDay.completedLabel')}</ThemedText>
              </View>
              <View style={styles.statCard}>
                <ThemedText style={styles.statValue}>{remainingCount}</ThemedText>
                <ThemedText style={styles.statLabel}>{t('myDay.remainingLabel')}</ThemedText>
              </View>
              <View style={styles.statCard}>
                <ThemedText style={styles.statValue}>{currentDay}</ThemedText>
                <ThemedText style={styles.statLabel}>{t('myDay.currentStageLabel')}</ThemedText>
              </View>
            </View>

            <View style={styles.heroActions}>
              <Pressable
                style={styles.toggleButton}
                onPress={() => setShowCompleted((prev) => !prev)}
              >
                <ThemedText style={styles.toggleButtonText}>
                  {showCompleted ? t('myDay.showPendingOnly') : t('myDay.showAll')}
                </ThemedText>
              </Pressable>

              {nextRoutine && (
                <Pressable style={styles.nextStepButton} onPress={nextRoutine.onPress}>
                  <ThemedText style={styles.nextStepButtonText}>
                    {t('myDay.openNextStep')}
                  </ThemedText>
                </Pressable>
              )}
            </View>
          </View>

          <RoutineSection
            title={t('myDay.readingSection')}
            routines={readingRoutines}
            badgeVariant="reading"
            showCompleted={showCompleted}
          />
          <RoutineSection
            title={t('myDay.drawingsSection')}
            routines={drawingRoutines}
            badgeVariant="drawings"
            showCompleted={showCompleted}
          />
          <RoutineSection
            title={t('myDay.mathSection')}
            routines={mathRoutines}
            badgeVariant="math"
            showCompleted={showCompleted}
          />
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: KittyTheme.colors.background,
  },
  canvas: {
    flex: 1,
    alignItems: 'stretch',
  },
  scroll: {
    width: '100%',
  },
  content: {
    width: '100%',
    alignSelf: 'center',
    paddingTop: spacing.md,
  },
  heroCard: {
    borderRadius: KittyTheme.radius.xl,
    backgroundColor: KittyTheme.colors.card,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...kittySoftShadow,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  mascot: {
    width: 76,
    height: 96,
  },
  mascotTablet: {
    width: 116,
    height: 144,
  },
  heroHeaderCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  heroTitle: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.title,
    fontSize: 20,
    lineHeight: 30,
  },
  heroSubtitle: {
    ...kittyTypography.body,
    color: KittyTheme.colors.textMuted,
    fontSize: 14,
    lineHeight: 18,
  },
  heroPercentBadge: {
    minWidth: 74,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: KittyTheme.radius.md,
    backgroundColor: KittyTheme.colors.primarySoft,
    alignItems: 'center',
  },
  heroPercentText: {
    ...kittyTypography.display,
    color: KittyTheme.colors.primaryStrong,
    fontSize: 26,
    lineHeight: 39,
  },
  progressTrack: {
    width: '100%',
    height: 12,
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.track,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: KittyTheme.colors.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    borderRadius: KittyTheme.radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    backgroundColor: KittyTheme.colors.cardMuted,
    borderWidth: 1,
    borderColor: KittyTheme.colors.border,
  },
  statValue: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    color: KittyTheme.colors.title,
  },
  statLabel: {
    ...kittyTypography.body,
    fontSize: 12,
    lineHeight: 14,
    color: KittyTheme.colors.textMuted,
    textAlign: 'center',
  },
  heroActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  toggleButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: KittyTheme.radius.md,
    borderWidth: 1,
    borderColor: KittyTheme.colors.borderStrong,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: KittyTheme.colors.primarySoft,
    paddingHorizontal: spacing.md,
  },
  toggleButtonText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.primaryStrong,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  nextStepButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: KittyTheme.radius.md,
    borderWidth: 1,
    borderColor: KittyTheme.colors.primaryStrong,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: KittyTheme.colors.primary,
    paddingHorizontal: spacing.md,
  },
  nextStepButtonText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.onPrimary,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  sectionCard: {
    borderRadius: KittyTheme.radius.lg,
    backgroundColor: KittyTheme.colors.card,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    padding: spacing.lg,
    gap: spacing.md,
    ...kittySoftShadow,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.title,
    fontSize: 20,
    lineHeight: 30,
  },
  sectionPercentBadge: {
    minWidth: 56,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 999,
    alignItems: 'center',
  },
  sectionPercentReading: {
    backgroundColor: KittyTheme.colors.primarySoft,
  },
  sectionPercentDrawings: {
    backgroundColor: KittyTheme.colors.warningSoft,
  },
  sectionPercentMath: {
    backgroundColor: KittyTheme.colors.plumSoft,
  },
  sectionPercentText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.primaryStrong,
    fontSize: 13,
    lineHeight: 20,
  },
  sectionRows: {
    gap: spacing.sm,
  },
});
