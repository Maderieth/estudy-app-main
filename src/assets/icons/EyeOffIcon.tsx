import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const EyeOffIcon = ({ color, size, style }: { color: string; size: string, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path stroke={color} strokeLinecap="round" strokeWidth="2" d="M22 8s-4 6-10 6S2 8 2 8" />
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 13.5 1.5 2.5M20 11l2 2M2 13l2-2M9 13.5 7.5 16" />
  </Svg>
);
