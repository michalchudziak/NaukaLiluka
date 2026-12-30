import { StyleSheet, Switch, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { KittyTheme, kittyTypography, spacing } from '@/constants/KittyTheme';

interface SwitchSettingProps {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}

export function SwitchSetting({ label, description, value, onValueChange }: SwitchSettingProps) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <ThemedText style={styles.label}>{label}</ThemedText>
        {description && <ThemedText style={styles.description}>{description}</ThemedText>}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: KittyTheme.colors.track, true: KittyTheme.colors.success }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: KittyTheme.colors.card,
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  label: {
    ...kittyTypography.heading,
    fontSize: 16,
    lineHeight: 24,
    color: KittyTheme.colors.title,
  },
  description: {
    ...kittyTypography.body,
    fontSize: 13,
    color: KittyTheme.colors.textMuted,
    marginTop: spacing.xs,
    lineHeight: 18,
  },
});
