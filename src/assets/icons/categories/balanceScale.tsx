import { StyleProp, ViewStyle } from "react-native"
import Svg, { Path } from "react-native-svg"

export const BalanceScaleIcon = ({ color, size, style }: { color: string, size: number, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
    <Path fill={color} fillRule="evenodd" d="M18.5 7.25a.75.75 0 0 0-.692.462l-2.5 6a.75.75 0 0 0-.058.288 3.75 3.75 0 1 0 7.5 0 .75.75 0 0 0-.058-.289l-2.5-6a.75.75 0 0 0-.692-.461h-1Zm-1.375 6L19 8.75l1.875 4.5h-3.75Z" clipRule="evenodd" />
    <Path fill={color} fillRule="evenodd" d="M12 5.75a1 1 0 0 1 1 1v13h4a1 1 0 1 1 0 2H7a1 1 0 1 1 0-2h4v-13a1 1 0 0 1 1-1ZM3 5a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm10 0a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2h-6a1 1 0 0 1-1-1Z" clipRule="evenodd" />
    <Path fill={color} d="M9.25 5a2.75 2.75 0 1 1 5.5 0 2.75 2.75 0 0 1-5.5 0Z" />
    <Path fill={color} fillRule="evenodd" d="M4.5 7.25a.75.75 0 0 0-.692.462l-2.5 6A.75.75 0 0 0 1.25 14a3.75 3.75 0 1 0 7.5 0 .75.75 0 0 0-.058-.289l-2.5-6A.75.75 0 0 0 5.5 7.25h-1Zm-1.375 6L5 8.75l1.875 4.5h-3.75Z" clipRule="evenodd" />
  </Svg>
)
