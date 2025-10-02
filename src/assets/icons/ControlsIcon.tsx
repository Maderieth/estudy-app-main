import { StyleProp, ViewStyle } from "react-native"
import Svg, { Path } from "react-native-svg"

export const ControlIcon = ({ color, size, style, control }: { control: 'play' | 'stop', color: string, size: number, style?: StyleProp<ViewStyle> }) => {
  if (control === 'play') {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
        <Path fill={color} d="M13.94 6.337c1.633.928 2.917 1.657 3.83 2.324.921.673 1.602 1.376 1.846 2.302.179.68.179 1.394 0 2.074-.244.926-.925 1.63-1.845 2.301-.914.668-2.198 1.397-3.83 2.325-1.578.896-2.908 1.652-3.918 2.081-1.018.433-1.946.653-2.848.397a4.004 4.004 0 0 1-1.751-1.034c-.66-.666-.924-1.585-1.05-2.692-.124-1.098-.124-2.536-.124-4.365v-.1c0-1.829 0-3.267.124-4.365.126-1.107.39-2.026 1.05-2.692A4.004 4.004 0 0 1 7.175 3.86c.902-.256 1.83-.036 2.848.397 1.01.43 2.34 1.185 3.918 2.081Z" />
      </Svg>
    )
  }
  return (
    <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
      <Path fill={color} fillRule="evenodd" d="M3.25 7A3.75 3.75 0 0 1 7 3.25h10A3.75 3.75 0 0 1 20.75 7v10A3.75 3.75 0 0 1 17 20.75H7A3.75 3.75 0 0 1 3.25 17V7Z" clipRule="evenodd" />
    </Svg>
  )
}