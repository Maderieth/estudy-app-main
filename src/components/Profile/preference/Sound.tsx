import { Title } from "@components/ui/Title";
import { COLORS } from "@const/constant";
import { useState } from "react";
import { useColorScheme, View } from "react-native";
import { ModalSounds } from "./ModalSounds";


export function SoundPreference() {
  const theme = useColorScheme();
  const [colors, setColors] = useState<string[]>(['red', 'blue', 'green', 'yellow', 'purple', 'orange']);

  return (
    <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Title title="Sonido de notificación" variant="h6" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />

      <ModalSounds handleChangeColors={setColors} styleButton={{
        display: 'flex', flexDirection: 'row', gap: 10,
        backgroundColor: theme === 'light' ? COLORS.zinc[50] : '#21273d',
        borderColor: theme === 'dark' ? '#2c3758' : 'transparent',
        borderWidth: 1,
        padding: 7,
        paddingHorizontal: 15,
        elevation: 3, borderRadius: 20,
      }}
        childrenButton={<Title title="Kim Possible" variant="h6" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[500] }} />}
      />

    </View>
  );
}