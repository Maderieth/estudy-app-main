import { PixelRatio, StyleProp, Text, TextStyle } from "react-native";

export type TitleVariant = 'h1' | 'h2' | 'h2/5' | 'h3' | 'h3/5' | 'h4' | 'h4/5' | 'h5' | 'h5/5' | 'h6' | 'md' | 'sm-5' | 'sm' | 'xs-5' | 'xs';
type TitleWeight = 'bold' | 'light' | 'normal' | 'extrabold'
const sizes: Record<TitleVariant, number> = {
  h1: 32,
  h2: 28,
  'h2/5': 26,
  h3: 24,
  'h3/5': 22,
  h4: 20,
  'h4/5': 18,
  h5: 16,
  'h5/5': 15,
  h6: 14,
  md: 13,
  "sm-5": 12.5,
  sm: 12,
  'xs-5': 11,
  xs: 10
};

const weights: Record<TitleWeight, TextStyle['fontFamily']> = {
  extrabold: 'arial-rounded-extrabold',
  bold: 'arial-rounded-bold',  
  normal: 'arial-rounded',
  light: 'arial-rounded-light',
};

export function Title({ title, variant = 'h3', style, weight = 'bold' }: { weight?: TitleWeight, title: string, variant?: TitleVariant, style?: StyleProp<TextStyle> }) {
  return (
    <Text
      style={[
        {
          fontSize: sizes[variant] / PixelRatio.getFontScale(),
          fontFamily: weights[weight],
        },
        style,
      ]}
    >{title}</Text>
  )
}