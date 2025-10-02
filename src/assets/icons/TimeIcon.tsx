import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const TimeIcon = ({ color, size, style, stroke = 2 }: { color: string; size: string, style?: StyleProp<ViewStyle>, stroke?: number }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} d="M16 12h-4V6" />
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth={stroke} d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2M18.848 4.17a11.19 11.19 0 0 1 .985.986M15 2c.482.143.955.326 1.413.547m5.024 5.008c.228.468.417.952.563 1.445" />
  </Svg>
);