import Svg, { Ellipse, Path } from 'react-native-svg';

export function PawIcon({ size = 20, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Ellipse cx={5} cy={11} rx={2.3} ry={3} fill={color} transform="rotate(-24 5 11)" />
      <Ellipse cx={9.4} cy={6.2} rx={2.4} ry={3.3} fill={color} transform="rotate(-8 9.4 6.2)" />
      <Ellipse cx={14.6} cy={6.2} rx={2.4} ry={3.3} fill={color} transform="rotate(8 14.6 6.2)" />
      <Ellipse cx={19} cy={11} rx={2.3} ry={3} fill={color} transform="rotate(24 19 11)" />
      <Path
        d="M12 11.2c-3.4 0-6.3 3.3-6.3 6.1 0 2 1.5 3.2 3.3 3.2 1.2 0 2-.5 3-.5s1.8.5 3 .5c1.8 0 3.3-1.2 3.3-3.2 0-2.8-2.9-6.1-6.3-6.1z"
        fill={color}
      />
    </Svg>
  );
}
