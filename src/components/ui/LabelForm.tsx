import { TITLE } from "@const/constant";
import { PixelRatio, Text, TextStyle } from "react-native";

export function LabelForm({ title, style, isRequired = false, styleRequired }: { title: string, style?: TextStyle, isRequired?: boolean, styleRequired?: TextStyle }) {
  return (
    <Text style={[{
      fontFamily: 'arial-rounded-bold',
      fontSize: 13 / PixelRatio.getFontScale(),
      marginBottom: 4,
    }, style]}>{title}
      {
        isRequired && (<Text style={[{ display: 'contents', color: 'red', opacity: 0.5, fontSize: TITLE.md, paddingHorizontal: 5 }, styleRequired]}>*</Text>)
      }
    </Text>
  )
}