import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const MoonIcon = ({ color, size, focused, style }: { color: string, size: string, focused: boolean, style?: StyleProp<ViewStyle> }) => {

  if (focused) {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
        <Path fill={color} fillRule="evenodd" d="M10.516 2.043a.75.75 0 0 1 .067.81 7.807 7.807 0 0 0 10.563 10.564.75.75 0 0 1 1.084.832c-1.074 4.586-5.19 8.001-10.103 8.001-5.731 0-10.377-4.646-10.377-10.377 0-4.914 3.415-9.029 8-10.103a.75.75 0 0 1 .766.273Z" clipRule="evenodd" />
      </Svg>
    )
  }

  return (
    <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
      <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21.5 14.078A8.557 8.557 0 0 1 9.922 2.5C5.668 3.497 2.5 7.315 2.5 11.873a9.627 9.627 0 0 0 9.627 9.627c4.558 0 8.376-3.168 9.373-7.422Z" />
    </Svg>
  )
}
