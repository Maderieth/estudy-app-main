import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const CalendarIcon = ({ color, size, style }: { color: string, size: number , style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path fill={color} d="M13 4h-2C7.229 4 5.343 4 4.172 5.172 3.228 6.115 3.045 7.52 3.009 10H20.99c-.036-2.48-.22-3.885-1.163-4.828C18.657 4 16.771 4 13 4Z" opacity=".4" />
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 2v4M8 2v4M13 4h-2C7.229 4 5.343 4 4.172 5.172 3 6.343 3 8.229 3 12v2c0 3.771 0 5.657 1.172 6.828C5.343 22 7.229 22 11 22h2c3.771 0 5.657 0 6.828-1.172C21 19.657 21 17.771 21 14v-2c0-3.771 0-5.657-1.172-6.828C18.657 4 16.771 4 13 4ZM3 10h18" />
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.995 14h.01m-.01 4h.01m3.986-4H16m-8 0h.009M8 18h.009" />
  </Svg>
)