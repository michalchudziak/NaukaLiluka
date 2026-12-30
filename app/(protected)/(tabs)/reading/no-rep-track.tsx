import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { ColorPicker } from '@/components/ColorPicker';
import { StateActionRow } from '@/components/StateActionRow';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { useChooseNoRepItems, useNoRepStatus } from '@/hooks/useNoRep';
import { usePresentationLaunch } from '@/hooks/usePresentationLaunch';
import { useRoutinePlan } from '@/hooks/useRoutinePlan';
import { useTranslation } from '@/hooks/useTranslation';
import { type ContentType, serializeCompletion } from '@/shared/presentation';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const guideImage = require('@/assets/images/guides/no-rep.jpg');

export default function NoRepScreen() {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const { t } = useTranslation();
  const router = useRouter();
  const [selectedColor, setSelectedColor] = useState('#000000');
  const status = useNoRepStatus();
  const chooseItems = useChooseNoRepItems();
  const { launch, isLaunching } = usePresentationLaunch();
  const { isRoutineActive } = useRoutinePlan();
  const tabBarHeight = useBottomTabBarHeight();

  const wordsCompleted = status?.isWordsCompleted ?? false;
  const sentencesCompleted = status?.isSentencesCompleted ?? false;

  const imageSize = Math.min(width * 0.35, 160);

  const handlePress = (contentType: ContentType) =>
    launch(async () => {
      if (!isRoutineActive('noRep')) {
        Alert.alert(t('common.ok'), t('common.availableLater'));
        return false;
      }

      const selected = await chooseItems({ contentType });

      if (selected.length === 0) {
        Alert.alert(t(contentType === 'words' ? 'noRep.noMoreWords' : 'noRep.noMoreSentences'));
        return false;
      }

      router.push({
        pathname: '/display',
        params: {
          items: JSON.stringify(selected),
          color: selectedColor,
          type: contentType,
          completion: serializeCompletion({ kind: 'noRep', contentType }),
        },
      });
      return true;
    });

  const actions = [
    {
      id: 'words',
      title: t('noRep.words'),
      subtitle: wordsCompleted ? t('myDay.doneStatus') : t('myDay.pendingStatus'),
      isCompleted: wordsCompleted,
      onPress: () => void handlePress('words'),
    },
    {
      id: 'sentences',
      title: t('noRep.sentences'),
      subtitle: sentencesCompleted ? t('myDay.doneStatus') : t('myDay.pendingStatus'),
      isCompleted: sentencesCompleted,
      onPress: () => void handlePress('sentences'),
    },
  ] as const;

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: spacing.md,
            paddingBottom: tabBarHeight + spacing.lg,
            paddingHorizontal: metrics.screenPadding,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.guideCard, { maxWidth: metrics.maxContentWidth }]}>
          <View style={styles.guideRow}>
            <Image
              source={guideImage}
              style={[styles.guideImage, { width: imageSize, height: imageSize }]}
              resizeMode="cover"
            />
            <View style={styles.guideTextWrap}>
              <ThemedText style={styles.guideTitle}>{t('noRep.guideTitle')}</ThemedText>
              <ThemedText style={styles.guideBody}>{t('noRep.guideBody')}</ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.textContainer, { maxWidth: metrics.maxContentWidth }]}>
          <ThemedText style={styles.counter}>
            {t('noRep.knownWordsCount', {
              count: status?.displayedWordsCount ?? 0,
              total: status?.totalWordsCount ?? 0,
            })}
          </ThemedText>
          <ThemedText style={styles.counter}>
            {t('noRep.knownSentencesCount', {
              count: status?.displayedSentencesCount ?? 0,
              total: status?.totalSentencesCount ?? 0,
            })}
          </ThemedText>
        </View>

        <ThemedView
          style={[
            styles.actionsCard,
            {
              maxWidth: metrics.maxContentWidth,
            },
          ]}
        >
          {actions.map((action) => (
            <StateActionRow
              key={action.id}
              title={action.title}
              subtitle={action.subtitle}
              isCompleted={action.isCompleted}
              onPress={action.onPress}
              disabled={isLaunching}
            />
          ))}
        </ThemedView>

        <View style={[styles.pickerWrap, { maxWidth: metrics.maxContentWidth }]}>
          <ColorPicker
            selectedColor={selectedColor}
            onColorSelect={setSelectedColor}
            label={t('reading.selectColor')}
          />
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
  scrollContent: {
    flexGrow: 1,
    width: '100%',
    gap: spacing.lg,
  },
  guideCard: {
    width: '100%',
    borderRadius: KittyTheme.radius.xl,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.lg,
    alignSelf: 'center',
    ...kittySoftShadow,
  },
  guideRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    alignItems: 'center',
  },
  guideImage: {
    borderRadius: KittyTheme.radius.md,
  },
  guideTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  guideTitle: {
    ...kittyTypography.heading,
    fontSize: 17,
    lineHeight: 26,
    color: KittyTheme.colors.title,
  },
  guideBody: {
    ...kittyTypography.body,
    fontSize: 14,
    lineHeight: 20,
    color: KittyTheme.colors.textMuted,
  },
  actionsCard: {
    width: '100%',
    borderRadius: KittyTheme.radius.xl,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.lg,
    gap: spacing.md,
    alignSelf: 'center',
    ...kittySoftShadow,
  },
  counter: {
    ...kittyTypography.body,
    fontSize: 15,
    color: KittyTheme.colors.textMuted,
  },
  textContainer: {
    width: '100%',
    borderRadius: KittyTheme.radius.md,
    backgroundColor: KittyTheme.colors.cardMuted,
    borderWidth: 1,
    borderColor: KittyTheme.colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  pickerWrap: {
    width: '100%',
  },
});
