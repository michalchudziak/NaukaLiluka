import { Pressable, StyleSheet, View } from 'react-native';
import { KittyTheme, kittyTypography, spacing } from '@/constants/KittyTheme';
import { ThemedText } from './ThemedText';
import { PawIcon } from './ui/PawIcon';

interface StateActionRowProps {
  title: string;
  subtitle: string;
  isCompleted?: boolean;
  disabled?: boolean;
  onPress: () => void;
}

export function StateActionRow({
  title,
  subtitle,
  isCompleted = false,
  disabled = false,
  onPress,
}: StateActionRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      style={({ pressed }) => [
        styles.row,
        isCompleted && styles.rowDone,
        pressed && styles.rowPressed,
        disabled && styles.rowPressed,
      ]}
      onPress={onPress}
    >
      <View style={[styles.paw, isCompleted ? styles.pawCompleted : styles.pawPending]}>
        <PawIcon
          size={20}
          color={isCompleted ? KittyTheme.colors.success : KittyTheme.colors.warning}
        />
      </View>
      <View style={styles.textWrap}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
      </View>
      <ThemedText style={styles.arrow}>{isCompleted ? '✓' : '→'}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    borderRadius: KittyTheme.radius.md,
    borderWidth: 1,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  rowDone: {
    backgroundColor: KittyTheme.colors.successSoft,
  },
  rowPressed: {
    opacity: 0.75,
  },
  paw: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pawPending: {
    backgroundColor: KittyTheme.colors.warningSoft,
  },
  pawCompleted: {
    backgroundColor: KittyTheme.colors.successSoft,
  },
  textWrap: {
    flex: 1,
    gap: spacing.xxs,
  },
  title: {
    ...kittyTypography.heading,
    fontSize: 17,
    lineHeight: 26,
    color: KittyTheme.colors.title,
  },
  subtitle: {
    ...kittyTypography.body,
    fontSize: 13,
    lineHeight: 16,
    color: KittyTheme.colors.textMuted,
  },
  arrow: {
    ...kittyTypography.heading,
    fontSize: 20,
    lineHeight: 30,
    color: KittyTheme.colors.primaryStrong,
  },
});
