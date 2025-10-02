import { COLORS } from "@/lib/constants/constant";
import { Title, TitleVariant } from "@components/ui/Title";
import { LinearGradient } from "expo-linear-gradient";
import { memo } from "react";
import { Pressable, StyleSheet, useColorScheme, View } from "react-native";


type HandleChangeType = React.Dispatch<React.SetStateAction<number[]>>;

export function DayTabs({ days, daysSelected, handleChange }: { days: { id: number, name: string }[], daysSelected: number[], handleChange: HandleChangeType }) {

  return (
    <View style={{ position: 'relative', flexDirection: 'row', flexWrap: 'wrap', gap: 5, justifyContent: 'flex-end', paddingVertical: 5, marginBottom: 10, width: '100%' }}>
      {
        days.map(({ id, name }) => (
          <Chip
            key={id}
            id={id}
            name={name}
            handleChange={handleChange}
            selected={daysSelected.includes(id)}
          />
        ))
      }
    </View>
  )
}

export const Chip = memo(
  ({
    id,
    name,
    selected,
    handleChange,
    fontSize = "sm",
  }: {
    id: number;
    name: string;
    handleChange: HandleChangeType;
    selected: boolean;
    fontSize?: TitleVariant;
  }) => {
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
          borderRadius: 99,
          boxShadow: [{ offsetX: 0, offsetY: 1, color: theme === 'light' ? COLORS.zinc[300] : '#21273d', blurRadius: 1, spreadDistance: 0 }],
        }}
        onPress={() =>
          handleChange((prev: number[]) => {
            if (!prev.includes(id) && prev.length === 2) {
              return [...prev.slice(1), id];
            } else {
              return prev;
            }
          })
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
                opacity: theme === 'dark' ? 0.75 : 1
              }}
            />
            <Title title={name} variant={fontSize} style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[200] }} />
          </>
        }
      </Pressable>
    )
  })