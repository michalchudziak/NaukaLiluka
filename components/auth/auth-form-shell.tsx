import { Link } from 'expo-router';
import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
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

const mascot = require('@/assets/images/mascot/group.png');

export function AuthFormShell({
  title,
  description,
  children,
  switchHref,
  switchPrompt,
  switchLabel,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  switchHref: './sign-in' | './sign-up' | './forgot-password' | './reset-password';
  switchPrompt: string;
  switchLabel: string;
}) {
  const { width } = useWindowDimensions();
  const metrics = getKittyMetrics(width);

  return (
    <KeyboardAvoidingView
      style={styles.keyboard}
      behavior={process.env.EXPO_OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: metrics.screenPadding,
            paddingVertical: metrics.isTablet ? spacing['4xl'] : spacing['2xl'],
          },
        ]}
      >
        <View style={[styles.card, metrics.isTablet && styles.cardTablet]}>
          <View style={styles.header}>
            <Image source={mascot} style={styles.mascot} resizeMode="contain" accessible={false} />
            <ThemedText style={[styles.title, metrics.isTablet && styles.titleTablet]}>
              {title}
            </ThemedText>
            <ThemedText style={styles.description}>{description}</ThemedText>
          </View>

          <View style={styles.form}>{children}</View>

          <View style={styles.footer}>
            <ThemedText style={styles.footerText}>{switchPrompt}</ThemedText>
            <Link href={switchHref} asChild>
              <TouchableOpacity activeOpacity={0.8}>
                <ThemedText style={styles.footerLink}>{switchLabel}</ThemedText>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    backgroundColor: KittyTheme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    gap: spacing['2xl'],
    borderRadius: KittyTheme.radius.xl,
    borderWidth: 2,
    borderColor: KittyTheme.colors.border,
    backgroundColor: KittyTheme.colors.card,
    padding: spacing['2xl'],
    ...kittySoftShadow,
  },
  cardTablet: {
    padding: spacing['3xl'],
  },
  header: {
    gap: spacing.md,
  },
  mascot: {
    width: '100%',
    height: 150,
  },
  title: {
    ...kittyTypography.display,
    fontSize: 32,
    lineHeight: 48,
    color: KittyTheme.colors.title,
    textAlign: 'center',
  },
  titleTablet: {
    fontSize: 40,
    lineHeight: 60,
  },
  description: {
    ...kittyTypography.body,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    color: KittyTheme.colors.textMuted,
  },
  form: {
    gap: spacing.lg,
  },
  footer: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  footerText: {
    ...kittyTypography.body,
    fontSize: 15,
    lineHeight: 20,
    color: KittyTheme.colors.textMuted,
    textAlign: 'center',
  },
  footerLink: {
    ...kittyTypography.heading,
    fontSize: 16,
    lineHeight: 24,
    color: KittyTheme.colors.primaryStrong,
  },
});
