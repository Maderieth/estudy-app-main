import { COLORS } from "@const/constant";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, StyleSheet, useColorScheme } from "react-native";
import { Title, TitleVariant } from "./ui/Title";

type ChipProps = {
  id: string;
  name: string;
  handleChange: (id: string) => void;
  selected: boolean;
  fontSize?: TitleVariant;
}

export const ChipSingle = ({ id, name, selected, handleChange, fontSize = "sm" }: ChipProps) => {
  const theme = useColorScheme()

  return (
    <Pressable
      style={{
        position: 'relative',
        zIndex: 1,
        padding: 4,
        overflow: 'hidden',
        paddingHorizontal: 12,
        borderColor: !selected ? (theme === 'dark' ? '#2c3758' : 'transparent') : 'transparent',
        borderWidth: theme === 'dark' ? 1 : undefined,
        borderRadius: 9999,
        boxShadow: [{ offsetX: 0, offsetY: 1, color: theme === 'light' ? COLORS.primary[700] : '#21273d', blurRadius: 1, spreadDistance: 0 }],
      }}
      onPress={() =>
        handleChange(id)
      }
    >
      {selected ?
        (<>
          <LinearGradient
            colors={[
              theme === 'light' ? COLORS.primary[400] : '#33426b',
              theme === 'light' ? COLORS.primary[700] : '#11121C'
            ]}
            style={{ ...StyleSheet.absoluteFillObject, }}
          />
          <Title title={name} variant={fontSize} style={{ color: '#fff' }} />
        </>) :
        <>
          <LinearGradient
            colors={[
              theme === 'light' ? '#fff' : '#21273d',
              theme === 'light' ? '#fff' : '#21273d'
            ]}
            style={{
              ...StyleSheet.absoluteFillObject,
              opacity: theme === 'dark' ? 0.75 : 1,
              zIndex: -5
            }}
          />

          <Title title={name} variant={fontSize} style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200] }} />
        </>
      }
    </Pressable>
  )
}