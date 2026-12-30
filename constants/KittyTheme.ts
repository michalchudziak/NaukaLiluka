import type { TextStyle, ViewStyle } from 'react-native';

export const KittyTheme = {
  breakpoints: {
    tablet: 768,
    wideTablet: 1024,
  },
  colors: {
    background: '#fff0f5',
    backgroundAlt: '#ffdfea',
    surface: '#ffffff',
    card: '#fffbfd',
    cardMuted: '#fff4f8',
    border: '#f7c9d9',
    borderStrong: '#d9739b',
    text: '#4a2438',
    textMuted: '#85586c',
    title: '#8a1f52',
    primary: '#c93672',
    primaryStrong: '#9c2256',
    primarySoft: '#fddbe8',
    onPrimary: '#ffffff',
    success: '#2f7a58',
    successSoft: '#e6f4ec',
    warning: '#ee7fa8',
    warningSoft: '#ffe1ec',
    danger: '#b3261e',
    dangerSoft: '#fde7e4',
    dangerBorder: '#f0b0a8',
    plumSoft: '#f3dcf0',
    track: '#fcd6e3',
    tabSurface: '#fff7fa',
  },
  spacing: {
    xxs: 2,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    '4xl': 40,
  },
  radius: {
    xl: 30,
    lg: 22,
    md: 16,
    sm: 12,
  },
} as const;

export type KittyMetrics = {
  isTablet: boolean;
  isWideTablet: boolean;
  screenPadding: number;
  sectionGap: number;
  cardPadding: number;
  maxContentWidth: number;
};

export function getKittyMetrics(width: number): KittyMetrics {
  const isTablet = width >= KittyTheme.breakpoints.tablet;
  const isWideTablet = width >= KittyTheme.breakpoints.wideTablet;

  return {
    isTablet,
    isWideTablet,
    screenPadding: isWideTablet ? 34 : isTablet ? 28 : 18,
    sectionGap: isTablet ? 20 : 14,
    cardPadding: isTablet ? 22 : 16,
    // Use full available width (minus outer screen padding) on all devices.
    maxContentWidth: width,
  };
}

// Baloo 2 is tall: give display and heading text a lineHeight of at least 1.5 × fontSize,
// otherwise iOS cuts off dots and accents (i, ń, ś).
export const kittyTypography: Record<'display' | 'heading' | 'body' | 'mono', TextStyle> = {
  display: {
    fontFamily: 'Baloo2-ExtraBold',
  },
  heading: {
    fontFamily: 'Baloo2-SemiBold',
  },
  body: {
    fontFamily: 'Nunito-Regular',
  },
  mono: {
    fontFamily: 'SpaceMono',
    letterSpacing: 0.2,
  },
};

export const spacing = KittyTheme.spacing;

export const kittyShadow: ViewStyle = {
  shadowColor: '#a03a66',
  shadowOpacity: 0.2,
  shadowRadius: 12,
  shadowOffset: {
    width: 0,
    height: 5,
  },
  elevation: 8,
};

export const kittySoftShadow: ViewStyle = {
  shadowColor: '#a03a66',
  shadowOpacity: 0.12,
  shadowRadius: 8,
  shadowOffset: {
    width: 0,
    height: 3,
  },
  elevation: 4,
};
