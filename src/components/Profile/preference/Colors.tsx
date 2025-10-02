import { Title } from "@components/ui/Title";
import { COLORS, COLORS_DEFAULT } from "@const/constant";
import * as AsyncStorage from "expo-secure-store";
import { useState } from "react";
import { useColorScheme, View } from "react-native";
import { ChangeColors } from "./ModalColors";

export function ColorsPreference() {
  const theme = useColorScheme();
  const [colors, setColors] = useState<string[]>(JSON.parse(AsyncStorage.getItem(COLORS_DEFAULT) ?? ''));
  return (
    <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Title title="Colores de horario" variant="h6" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
      <ChangeColors handleChangeColors={setColors} styleButton={{
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        backgroundColor: theme === 'light' ? COLORS.zinc[50] : '#21273d',
        borderColor: theme === 'dark' ? '#2c3758' : 'transparent',
        borderWidth: 1,
        padding: 7,
        paddingHorizontal: 10,
        elevation: 3, borderRadius: 20,
      }}
        childrenButton={
          colors.slice(0, 6).map((color, index) => <View key={index}
            style={{
              height: 17,
              width: 17,
              borderRadius: 99,
              backgroundColor: COLORS[color as keyof typeof COLORS][200],
              borderColor: COLORS[color as keyof typeof COLORS][500],
              borderWidth: 1,
              opacity: theme === 'light' ? 1 : 0.7
            }} />)
        }
      />

    </View>
  )
}