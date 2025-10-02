import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const ArrowDownIcon = ({ color, size, style, stroke = 1.5 }: { stroke?: number, color: string; size: string, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} d="M18 9s-4.419 6-6 6c-1.581 0-6-6-6-6" />
  </Svg>
);
