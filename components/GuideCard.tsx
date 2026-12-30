import {
  Image,
  type ImageSourcePropType,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';

type GuideCardProps = {
  image: ImageSourcePropType;
  title: string;
  body: string;
};

export function GuideCard({ image, title, body }: GuideCardProps) {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);
  const imageSize = Math.min(width * 0.35, 160);

  return (
    <View style={[styles.card, { maxWidth: metrics.maxContentWidth }]}>
      <View style={styles.row}>
        <Image
          source={image}
          style={[styles.image, { width: imageSize, height: imageSize }]}
          resizeMode="cover"
        />
        <View style={styles.textWrap}>
          <ThemedText style={styles.title}>{title}</ThemedText>
          <ThemedText style={styles.body}>{body}</ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: KittyTheme.radius.xl,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing.lg,
    alignSelf: 'center',
    ...kittySoftShadow,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.lg,
    alignItems: 'center',
  },
  image: {
    borderRadius: KittyTheme.radius.md,
  },
  textWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    ...kittyTypography.heading,
    fontSize: 17,
    lineHeight: 26,
    color: KittyTheme.colors.title,
  },
  body: {
    ...kittyTypography.body,
    fontSize: 14,
    lineHeight: 20,
    color: KittyTheme.colors.textMuted,
  },
});
