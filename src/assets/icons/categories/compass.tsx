import { StyleProp, ViewStyle } from "react-native"
import Svg, { Path} from "react-native-svg"

export const CompassIcon = ({ color, size, style }: { color: string, size: number, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path fill={color} fillRule="evenodd" d="M10.385 9.077a1 1 0 0 1 .538 1.308l-5 12a1 1 0 0 1-1.846-.77l5-12a1 1 0 0 1 1.308-.538Zm3.23 0a1 1 0 0 1 1.308.539l5 12a1 1 0 0 1-1.846.769l-5-12a1 1 0 0 1 .539-1.308ZM12 1a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V2a1 1 0 0 1 1-1Z" clipRule="evenodd" />
    <Path fill={color} d="M8.25 7a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0Z" />
    <Path fill={color} fillRule="evenodd" d="M2.45 12.165a1 1 0 0 1 1.385.285C5.66 15.222 8.65 17 12 17c3.351 0 6.34-1.778 8.165-4.55a1 1 0 0 1 1.67 1.1C19.678 16.827 16.09 19 12 19c-4.09 0-7.678-2.173-9.835-5.45a1 1 0 0 1 .285-1.385Z" clipRule="evenodd" />
    <Path fill={color} fillRule="evenodd" d="M12 16a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1Z" clipRule="evenodd" />
  </Svg>
)
