import { Text, type TextProps, useWindowDimensions } from 'react-native';
import { getKittyMetrics, KittyTheme, kittyTypography } from '@/constants/KittyTheme';

export function ThemedTitle({ style, ...props }: TextProps) {
  const { width } = useWindowDimensions();
  const { isTablet } = getKittyMetrics(width);

  return (
    <Text
      numberOfLines={1}
      adjustsFontSizeToFit
      maxFontSizeMultiplier={1.2}
      style={[
        {
          ...kittyTypography.display,
          fontSize: isTablet ? 28 : 24,
          color: KittyTheme.colors.title,
          textAlign: 'center',
        },
        style,
      ]}
      {...props}
    />
  );
}
