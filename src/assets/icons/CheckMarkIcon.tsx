import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const CheckMarkIcon = ({ color, size, style }: { color: string, size: number, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path stroke={color} strokeLinecap="round" strokeWidth="1.5" d="M17 3.338A9.954 9.954 0 0 0 12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10c0-.685-.069-1.354-.2-2" />
    <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12.5s1.5 0 3.5 3.5c0 0 5.559-9.167 10.5-11" />
  </Svg>
)