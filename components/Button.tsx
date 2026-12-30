import {
  type StyleProp,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  View,
  type ViewStyle,
} from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import {
  getKittyMetrics,
  KittyTheme,
  kittyShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export function Button({ title, onPress, style, disabled = false }: ButtonProps) {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);

  return (
    <TouchableOpacity
      style={[
        styles.button,
        metrics.isTablet && styles.buttonTablet,
        style,
        disabled && styles.buttonDisabled,
      ]}
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={styles.buttonContent}>
        <ThemedText
          type="title"
          style={[
            styles.buttonText,
            metrics.isTablet && styles.buttonTextTablet,
            disabled && styles.buttonTextDisabled,
          ]}
        >
          {title}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    borderColor: KittyTheme.colors.primaryStrong,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    minHeight: 94,
    maxHeight: 152,
    backgroundColor: KittyTheme.colors.primary,
    ...kittyShadow,
  },
  buttonTablet: {
    minHeight: 112,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing['2xl'],
  },
  buttonDisabled: {
    backgroundColor: KittyTheme.colors.borderStrong,
    borderColor: KittyTheme.colors.borderStrong,
    opacity: 0.7,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...kittyTypography.heading,
    color: KittyTheme.colors.onPrimary,
    textAlign: 'center',
    fontSize: 24,
    lineHeight: 36,
  },
  buttonTextTablet: {
    fontSize: 28,
    lineHeight: 42,
  },
  buttonTextDisabled: {
    color: KittyTheme.colors.onPrimary,
  },
  icon: {
    marginTop: spacing.xxs,
  },
});
