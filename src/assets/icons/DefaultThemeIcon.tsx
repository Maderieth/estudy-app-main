import { StyleProp, ViewStyle } from "react-native"
import Svg, { ClipPath, Defs, FeBlend, FeColorMatrix, FeComposite, FeFlood, FeGaussianBlur, FeOffset, Filter, G, Path } from "react-native-svg"

export const DefaultThemeIcon = ({ color, size, style }: { color: string, size: string, style?: StyleProp<ViewStyle> }) => (
  <Svg style={style} width={size} height={size} fill="none" viewBox="0 0 62 66">
    <G fill={color} fillRule="evenodd" clipPath="url(#a)" clipRule="evenodd" filter="url(#b)">
      <Path d="M17.625 30c0-7.94 6.436-14.375 14.375-14.375S46.375 22.061 46.375 30 39.939 44.375 32 44.375c-7.94 0-14.375-6.436-14.375-14.375ZM31.995 2.5a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0V5a2.5 2.5 0 0 1 2.5-2.5Zm-19.263 8.235a2.5 2.5 0 0 1 3.536 0l3.747 3.747a2.5 2.5 0 0 1-3.535 3.536l-3.748-3.748a2.5 2.5 0 0 1 0-3.535Zm38.531 0a2.5 2.5 0 0 1 0 3.535l-3.748 3.748a2.5 2.5 0 1 1-3.535-3.536l3.748-3.747a2.5 2.5 0 0 1 3.535 0ZM4.5 30A2.5 2.5 0 0 1 7 27.5h5a2.5 2.5 0 0 1 0 5H7A2.5 2.5 0 0 1 4.5 30Zm45 0a2.5 2.5 0 0 1 2.5-2.5h5a2.5 2.5 0 0 1 0 5h-5a2.5 2.5 0 0 1-2.5-2.5ZM20.018 41.982a2.5 2.5 0 0 1 0 3.536l-3.75 3.75a2.5 2.5 0 0 1-3.536-3.536l3.75-3.75a2.5 2.5 0 0 1 3.536 0Zm23.964.003a2.5 2.5 0 0 1 3.536 0l3.75 3.75a2.5 2.5 0 0 1-3.536 3.535l-3.75-3.75a2.5 2.5 0 0 1 0-3.535ZM31.996 47.5a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-5 0v-5a2.5 2.5 0 0 1 2.5-2.5Z" />
    </G>
    <G clipPath="url(#c)">
      <Path fill={color} fillRule="evenodd" d="M5 30C5 14.812 17.312 2.5 32.5 2.5S60 14.812 60 30 47.688 57.5 32.5 57.5 5 45.188 5 30Zm49.998 0c0-12.426-10.073-22.5-22.5-22.5C40.379 11.86 45.898 20.356 45.898 30c0 9.719-5.42 18.171-13.402 22.501 12.426 0 22.503-10.074 22.503-22.5Z" clipRule="evenodd" />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="red" d="M2 0h30v60H2z" />
      </ClipPath>
      <ClipPath id="c">
        <Path fill="red" d="M32 0h30v60H32z" />
      </ClipPath>
    </Defs>
  </Svg>
)

