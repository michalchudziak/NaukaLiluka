import { StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import {
  getKittyMetrics,
  KittyTheme,
  kittySoftShadow,
  kittyTypography,
  spacing,
} from '@/constants/KittyTheme';
import { WordColors } from '@/constants/WordColors';

interface ColorPickerProps {
  selectedColor: string;
  onColorSelect: (color: string) => void;
  label?: string;
}

export function ColorPicker({ selectedColor, onColorSelect, label }: ColorPickerProps) {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);

  return (
    <ThemedView style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}
      <View style={[styles.colorSwatches, metrics.isTablet && styles.colorSwatchesTablet]}>
        {WordColors.map((color) => (
          <TouchableOpacity
            key={color.name}
            onPress={() => onColorSelect(color.hex)}
            style={[
              styles.colorSwatch,
              metrics.isTablet && styles.colorSwatchTablet,
              { backgroundColor: color.hex },
              selectedColor === color.hex && styles.selectedSwatch,
            ]}
          />
        ))}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: spacing.xl,
    borderRadius: KittyTheme.radius.lg,
    backgroundColor: KittyTheme.colors.cardMuted,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    padding: spacing.lg,
    ...kittySoftShadow,
  },
  label: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    marginBottom: spacing.md,
    color: KittyTheme.colors.title,
  },
  colorSwatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
  },
  colorSwatchesTablet: {
    gap: spacing.lg,
  },
  colorSwatch: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    ...kittySoftShadow,
  },
  colorSwatchTablet: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  selectedSwatch: {
    borderColor: KittyTheme.colors.primaryStrong,
    borderWidth: 3,
  },
});
