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
import {
  Circle,
  Diamond,
  Heart,
  Hexagon,
  Pentagon,
  Plus,
  Square,
  Star,
  Triangle,
  X,
} from './shapes';

export type ShapeType =
  | 'circle'
  | 'triangle'
  | 'square'
  | 'x'
  | 'star'
  | 'pentagon'
  | 'hexagon'
  | 'diamond'
  | 'heart'
  | 'plus';

interface ShapePickerProps {
  selectedShape: ShapeType;
  onShapeSelect: (shape: ShapeType) => void;
  label?: string;
}

const shapes: ShapeType[] = [
  'circle',
  'triangle',
  'square',
  'x',
  'star',
  'pentagon',
  'hexagon',
  'diamond',
  'heart',
  'plus',
];

export function ShapePicker({ selectedShape, onShapeSelect, label }: ShapePickerProps) {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);

  const renderShape = (shape: ShapeType) => {
    const shapeProps = {
      size: metrics.isTablet ? 34 : 28,
      color: KittyTheme.colors.primaryStrong,
    };

    switch (shape) {
      case 'circle':
        return <Circle {...shapeProps} />;
      case 'square':
        return <Square {...shapeProps} />;
      case 'triangle':
        return <Triangle {...shapeProps} />;
      case 'x':
        return <X {...shapeProps} />;
      case 'star':
        return <Star {...shapeProps} />;
      case 'pentagon':
        return <Pentagon {...shapeProps} />;
      case 'hexagon':
        return <Hexagon {...shapeProps} />;
      case 'diamond':
        return <Diamond {...shapeProps} />;
      case 'heart':
        return <Heart {...shapeProps} />;
      case 'plus':
        return <Plus {...shapeProps} />;
    }
  };

  return (
    <ThemedView style={styles.container}>
      {label && <ThemedText style={styles.label}>{label}</ThemedText>}
      <View style={[styles.shapeSwatches, metrics.isTablet && styles.shapeSwatchesTablet]}>
        {shapes.map((shape) => (
          <TouchableOpacity
            key={shape}
            onPress={() => onShapeSelect(shape)}
            style={[
              styles.shapeSwatch,
              metrics.isTablet && styles.shapeSwatchTablet,
              selectedShape === shape && styles.selectedSwatch,
            ]}
          >
            {renderShape(shape)}
          </TouchableOpacity>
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
  shapeSwatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.md,
  },
  shapeSwatchesTablet: {
    gap: spacing.lg,
  },
  shapeSwatch: {
    width: 54,
    height: 54,
    borderRadius: KittyTheme.radius.sm,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    ...kittySoftShadow,
  },
  shapeSwatchTablet: {
    width: 62,
    height: 62,
  },
  selectedSwatch: {
    borderColor: KittyTheme.colors.primaryStrong,
    borderWidth: 3,
    backgroundColor: KittyTheme.colors.card,
  },
});
