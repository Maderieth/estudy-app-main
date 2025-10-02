import { StyleProp, ViewStyle } from "react-native"
import Svg, { Path } from "react-native-svg"

export const VibrationIcon = ({ color, size, style, level }: { level: 'strong' | 'normal' | 'mild', color: string, size: string, style?: StyleProp<ViewStyle> }) => {

  if (level === 'mild') {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 60 60">
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M13.75 15c.036-4.266.273-6.618 1.825-8.17C17.406 5 20.354 5 26.249 5h7.503c5.895 0 8.842 0 10.673 1.83 1.552 1.552 1.789 3.904 1.825 8.17m0 30c-.036 4.267-.273 6.618-1.825 8.17C42.594 55 39.647 55 33.752 55h-7.504c-5.894 0-8.842 0-10.673-1.83-1.552-1.552-1.789-3.904-1.825-8.17M48.75 21s-2.5.865-2.5 3.281c0 2.417 2.5 3.053 2.5 5.469 0 2.416-2.5 3.053-2.5 5.469 0 2.416 2.5 3.281 2.5 3.281M11.25 21s2.5.865 2.5 3.281c0 2.417-2.5 3.053-2.5 5.469 0 2.416 2.5 3.053 2.5 5.469 0 2.416-2.5 3.281-2.5 3.281" />
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M35 5H25l1.25 2.5h7.5L35 5Z" />
      </Svg>
    )
  } else if (level === 'normal') {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 60 60">
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M13.75 15c.036-4.266.273-6.618 1.825-8.17C17.406 5 20.354 5 26.249 5h7.503c5.895 0 8.842 0 10.673 1.83 1.552 1.552 1.789 3.904 1.825 8.17m0 30c-.036 4.267-.273 6.618-1.825 8.17C42.594 55 39.647 55 33.752 55h-7.504c-5.894 0-8.842 0-10.673-1.83-1.552-1.552-1.789-3.904-1.825-8.17M51 41s-3-1.087-3-4.125c0-3.038 3-3.837 3-6.875s-3-3.837-3-6.875S51 19 51 19M44.75 21s-2.5.865-2.5 3.281c0 2.417 2.5 3.053 2.5 5.469 0 2.416-2.5 3.053-2.5 5.469 0 2.416 2.5 3.281 2.5 3.281M15.25 21s2.5.865 2.5 3.281c0 2.417-2.5 3.053-2.5 5.469 0 2.416 2.5 3.053 2.5 5.469 0 2.416-2.5 3.281-2.5 3.281M9 19s3 1.087 3 4.125c0 3.038-3 3.837-3 6.875s3 3.837 3 6.875S9 41 9 41" />
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M35 5H25l1.25 2.5h7.5L35 5Z" />
      </Svg>
    )
  } else {
    return (
      <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 60 60">
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M13.75 15c.036-4.266.273-6.618 1.825-8.17C17.406 5 20.354 5 26.249 5h7.503c5.895 0 8.842 0 10.673 1.83 1.552 1.552 1.789 3.904 1.825 8.17m0 30c-.036 4.267-.273 6.618-1.825 8.17C42.594 55 39.647 55 33.752 55h-7.504c-5.894 0-8.842 0-10.673-1.83-1.552-1.552-1.789-3.904-1.825-8.17M47.5 41s-3-1.087-3-4.125c0-3.038 3-3.837 3-6.875s-3-3.837-3-6.875 3-4.125 3-4.125M53 44s-3-1.335-3-5.063c0-3.727 3-4.71 3-8.437 0-3.728-3-4.71-3-8.438C50 18.335 53 17 53 17M41.5 21s-2.5.865-2.5 3.281c0 2.417 2.5 3.053 2.5 5.469 0 2.416-2.5 3.053-2.5 5.469 0 2.416 2.5 3.281 2.5 3.281M18.25 21s2.5.865 2.5 3.281c0 2.417-2.5 3.053-2.5 5.469 0 2.416 2.5 3.053 2.5 5.469 0 2.416-2.5 3.281-2.5 3.281M12 19s3 1.087 3 4.125c0 3.038-3 3.837-3 6.875s3 3.837 3 6.875S12 41 12 41M6 17s3 1.335 3 5.063c0 3.727-3 4.71-3 8.437 0 3.728 3 4.71 3 8.438C9 42.664 6 44 6 44" />
        <Path stroke={color} strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M35 5H25l1.25 2.5h7.5L35 5Z" />
      </Svg>
    )
  }
}
