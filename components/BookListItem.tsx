import { Image, Pressable, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { KittyTheme, kittySoftShadow, kittyTypography, spacing } from '@/constants/KittyTheme';
import { useTranslation } from '@/hooks/useTranslation';
import type { Book } from '@/types/book';

interface BookListItemProps {
  book: Book;
  isCompleted: boolean;
  isAccessible: boolean;
  onPress: () => void;
}

export function BookListItem({ book, isCompleted, isAccessible, onPress }: BookListItemProps) {
  const { t } = useTranslation();
  const canInteract = isCompleted || isAccessible;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.bookItem,
        {
          backgroundColor:
            pressed && canInteract ? KittyTheme.colors.cardMuted : KittyTheme.colors.card,
          borderColor: KittyTheme.colors.border,
          opacity: canInteract ? 1 : 0.4,
        },
      ]}
      onPress={canInteract ? onPress : undefined}
      disabled={!canInteract}
    >
      <Image source={book.book.pages[0].image} style={styles.cover} resizeMode="cover" />
      <ThemedView style={styles.bookContent}>
        <ThemedText style={[styles.bookTitle, !canInteract && styles.disabledText]}>
          {book.book.title}
        </ThemedText>
        <ThemedView style={styles.bookStats}>
          <ThemedText style={[styles.bookInfo, !canInteract && styles.disabledText]}>
            {t('booksList.pages', { count: book.book.pages.length })}
          </ThemedText>
          <ThemedText style={[styles.bookInfo, !canInteract && styles.disabledText]}>
            {t('booksList.wordSets', { count: book.words.length })}
          </ThemedText>
          <ThemedText style={[styles.bookInfo, !canInteract && styles.disabledText]}>
            {t('booksList.sentenceSets', { count: book.sentences.length })}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bookItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.lg,
    padding: spacing.md,
    borderRadius: KittyTheme.radius.lg,
    borderWidth: 2,
    ...kittySoftShadow,
  },
  cover: {
    width: 104,
    height: 104,
    borderRadius: KittyTheme.radius.md,
  },
  bookContent: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  bookTitle: {
    ...kittyTypography.heading,
    fontSize: 18,
    lineHeight: 27,
    color: KittyTheme.colors.title,
    marginBottom: spacing.sm,
  },
  bookStats: {
    gap: spacing.xs,
    backgroundColor: 'transparent',
  },
  bookInfo: {
    ...kittyTypography.body,
    fontSize: 14,
    color: KittyTheme.colors.textMuted,
  },
  disabledText: {
    opacity: 0.6,
  },
});
