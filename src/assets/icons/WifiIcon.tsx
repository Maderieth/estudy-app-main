import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path } from "react-native-svg";

export const WifiIcon = ({ color, size, type, style }: { color: string, size: string, type: 'on' | 'off', style?: StyleProp<ViewStyle> }) => {
  if (type === 'on') {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
        <Path fill={color} fillRule="evenodd" d="M7.543 13.793c2.39-2.39 6.524-2.39 8.914 0a1 1 0 0 1-1.414 1.414c-1.61-1.61-4.476-1.61-6.086 0a1 1 0 0 1-1.414-1.414Z" clipRule="evenodd" />
        <Path fill={color} fillRule="evenodd" d="M4.86 10.732c4.36-3.633 10.146-3.659 14.303.019a1 1 0 0 1-1.326 1.498c-3.378-2.989-8.056-3.015-11.697.02a1 1 0 1 1-1.28-1.537Z" clipRule="evenodd" />
        <Path fill={color} fillRule="evenodd" d="M12 3.5c3.695 0 7.338 1.443 10.645 4.236a1 1 0 0 1-1.29 1.528C18.346 6.724 15.147 5.5 12 5.5c-3.147 0-6.346 1.223-9.355 3.764a1 1 0 0 1-1.29-1.528C4.662 4.943 8.305 3.5 12 3.5ZM9.75 18a2.25 2.25 0 1 1 4.5 0 2.25 2.25 0 0 1-4.5 0Z" clipRule="evenodd" />
      </Svg>
    )
  }

  return (
    <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 24 24">
      <Path fill={color} fillRule="evenodd" d="M7.798 13.788c1.32-1.3 2.946-1.924 4.79-1.763a1 1 0 1 1-.175 1.992c-1.229-.107-2.287.285-3.21 1.195a1 1 0 0 1-1.405-1.424ZM12.512 8.848a1 1 0 0 1 1.14-.836c2.014.31 3.908 1.32 5.51 2.739a1 1 0 1 1-1.325 1.498c-1.382-1.223-2.933-2.022-4.489-2.26a1 1 0 0 1-.836-1.14ZM9.947 9.18a1 1 0 0 1-.627 1.268c-1.094.37-2.172.98-3.18 1.82a1 1 0 1 1-1.28-1.536c1.178-.982 2.47-1.723 3.82-2.18a1 1 0 0 1 1.267.628ZM9.313 3.756c4.579-.875 9.213.501 13.332 3.98a1 1 0 0 1-1.29 1.528C17.618 6.11 13.581 4.977 9.688 5.721a1 1 0 1 1-.375-1.965ZM6.394 5.553a1 1 0 0 1-.447 1.341c-.885.443-2.083 1.34-3.302 2.37a1 1 0 1 1-1.29-1.528c1.23-1.038 2.583-2.073 3.698-2.63a1 1 0 0 1 1.341.447Z" clipRule="evenodd" />
      <Path fill={color} d="M12 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
      <Path fill={color} fillRule="evenodd" d="M1.293 1.293a1 1 0 0 1 1.414 0l20 20a1 1 0 0 1-1.414 1.414l-20-20a1 1 0 0 1 0-1.414Z" clipRule="evenodd" />
    </Svg>
  )
};
