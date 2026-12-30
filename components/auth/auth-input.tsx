import { StyleSheet, TextInput, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { KittyTheme, kittyTypography, spacing } from '@/constants/KittyTheme';

export function AuthInput({
  label,
  error,
  ...props
}: React.ComponentProps<typeof TextInput> & {
  label: string;
  error?: string | null;
}) {
  return (
    <View style={styles.wrapper}>
      <ThemedText style={styles.label}>{label}</ThemedText>
      <TextInput
        {...props}
        placeholderTextColor={KittyTheme.colors.textMuted}
        style={[styles.input, error ? styles.inputError : undefined]}
      />
      {error ? (
        <ThemedText selectable style={styles.errorText}>
          {error}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  label: {
    ...kittyTypography.heading,
    fontSize: 16,
    lineHeight: 24,
    color: KittyTheme.colors.title,
  },
  input: {
    minHeight: 54,
    borderRadius: KittyTheme.radius.md,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.cardMuted,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    color: KittyTheme.colors.text,
    ...kittyTypography.body,
    fontSize: 16,
    lineHeight: 20,
  },
  inputError: {
    borderColor: KittyTheme.colors.danger,
  },
  errorText: {
    ...kittyTypography.body,
    fontSize: 13,
    lineHeight: 18,
    color: KittyTheme.colors.danger,
  },
});
