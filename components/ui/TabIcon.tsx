import { Image, type ImageSourcePropType, StyleSheet } from 'react-native';

type TabIconProps = {
  source: ImageSourcePropType;
  focused: boolean;
};

export function TabIcon({ source, focused }: TabIconProps) {
  return (
    <Image
      source={source}
      style={[styles.icon, !focused && styles.inactive]}
      resizeMode="contain"
      accessible={false}
    />
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 34,
    height: 34,
  },
  inactive: {
    opacity: 0.5,
  },
});
