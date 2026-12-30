import { KittyTheme } from '@/constants/KittyTheme';
import { Button } from './Button';

interface TrackButtonProps {
  title: string;
  isCompleted?: boolean;
  onPress?: () => void;
}

export function TrackButton({ title, isCompleted = false, onPress }: TrackButtonProps) {
  const buttonColor = isCompleted ? KittyTheme.colors.success : KittyTheme.colors.primary;
  const buttonBorderColor = isCompleted
    ? KittyTheme.colors.borderStrong
    : KittyTheme.colors.primaryStrong;

  return (
    <Button
      title={`${title} ${isCompleted ? '✅' : '⏳'}`}
      onPress={onPress}
      style={{
        backgroundColor: buttonColor,
        borderColor: buttonBorderColor,
      }}
    />
  );
}
