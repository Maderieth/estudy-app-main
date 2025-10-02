import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const InfoIcon = ({ color, size, style }: { color: string, size: number, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path stroke={color} strokeLinejoin="round" strokeWidth="1.5" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10Z" />
    <Path stroke={color} strokeLinecap="round" strokeWidth="1.5" d="M10.024 10.01s1.43-.543 1.98 0c.496.49 0 6.982 0 6.982m-.054-9.724h.1" />
  </Svg>
)