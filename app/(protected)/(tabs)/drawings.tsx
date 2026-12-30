import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useRouter } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GuideCard } from '@/components/GuideCard';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import drawingsData from '@/content/drawings/index';
import { useDrawingsStatus } from '@/hooks/useDrawings';
import { useTranslation } from '@/hooks/useTranslation';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const guideImage = require('@/assets/images/guides/drawing.jpg');

function ListSeparator() {
  return <View style={styles.separator} />;
}

export default function DrawingsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const status = useDrawingsStatus();
  const todayTotal = status?.completedToday ? 1 : 0;
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const tabBarHeight = useBottomTabBarHeight();

  const progressPercent = todayTotal * 100;

  const handleSetPress = (setTitle: string) => {
    router.push({
      pathname: '/drawing-display',
      params: { setId: setTitle },
    });
  };

  const renderItem = ({ item }: { item: (typeof drawingsData)[0] }) => {
    const count = status?.completedSetTitle === item.title ? 1 : 0;

    return (
      <Pressable
        style={({ pressed }) => [styles.setCard, pressed && styles.setCardPressed]}
        onPress={() => handleSetPress(item.title)}
      >
        <Image source={item.images[0].image} style={styles.setCover} resizeMode="cover" />
        <ThemedView style={styles.setCardContent}>
          <ThemedText type="defaultSemiBold" style={styles.setTitle}>
            {item.title}
          </ThemedText>
          <ThemedText style={styles.setCount}>{t('drawings.presentedToday', { count })}</ThemedText>
        </ThemedView>
      </Pressable>
    );
  };

  const listHeader = (
    <View style={styles.headerContent}>
      <GuideCard
        image={guideImage}
        title={t('drawings.guideTitle')}
        body={t('drawings.guideBody')}
      />

      <ThemedView style={styles.header}>
        <View style={styles.headerTop}>
          <ThemedText type="subtitle" style={styles.totalCounter}>
            {t('drawings.totalToday', { count: todayTotal })}
          </ThemedText>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>

        <ThemedText style={styles.progressText}>
          {todayTotal > 0 ? t('myDay.doneStatus') : t('myDay.pendingStatus')}
        </ThemedText>
      </ThemedView>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.list}
        data={drawingsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.title}
        ListHeaderComponent={listHeader}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingHorizontal: metrics.screenPadding,
            paddingBottom: tabBarHeight + spacing.lg,
            maxWidth: metrics.maxContentWidth,
          },
        ]}
        ItemSeparatorComponent={ListSeparator}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: KittyTheme.colors.background,
  },
  list: {
    width: '100%',
  },
  headerContent: {
    gap: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  header: {
    width: '100%',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderRadius: KittyTheme.radius.lg,
    backgroundColor: KittyTheme.colors.card,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    gap: spacing.md,
    ...kittySoftShadow,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalCounter: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.title,
    fontSize: 19,
    lineHeight: 29,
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
  progressText: {
    ...kittyTypography.body,
    color: KittyTheme.colors.textMuted,
    fontSize: 13,
  },
  listContent: {
    width: '100%',
    alignSelf: 'center',
  },
  setCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    backgroundColor: KittyTheme.colors.card,
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    padding: spacing.md,
    ...kittySoftShadow,
  },
  setCover: {
    width: 84,
    height: 84,
    borderRadius: KittyTheme.radius.md,
  },
  setCardPressed: {
    backgroundColor: KittyTheme.colors.cardMuted,
  },
  setCardContent: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  setTitle: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.title,
    fontSize: 22,
    lineHeight: 33,
    marginBottom: spacing.xs,
  },
  setCount: {
    ...kittyTypography.body,
    color: KittyTheme.colors.textMuted,
    fontSize: 15,
  },
  separator: {
    height: 12,
    backgroundColor: 'transparent',
  },
});
