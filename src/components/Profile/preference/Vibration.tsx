import { VibrationIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import { COLORS, VIBRATION } from "@const/constant";
import * as AsyncStorage from "expo-secure-store";
import { useEffect, useState } from "react";
import { Pressable, useColorScheme, Vibration, View } from "react-native";

export function VibrationPreference() {
  const theme = useColorScheme();
  const [vibrate, setVibrate] = useState('normal')

  useEffect(() => {
    AsyncStorage.getItemAsync(VIBRATION)
      .then((dt) => {
        const dtFormt = JSON.parse(dt ? dt : '')
        setVibrate(dtFormt.name)
      })
  }, [])
  return (
    <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Title title="Vibración" variant="h6" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
      <View style={{
        display: 'flex', flexDirection: 'row', gap: 8,
        padding: 5,
        paddingHorizontal: 15,
        backgroundColor: theme === 'light' ? COLORS.zinc[50] : '#21273d',
        borderColor: theme === 'dark' ? '#2c3758' : 'transparent',
        borderWidth: 1,
        shadowRadius: 20,
        elevation: 3, borderRadius: 20,
      }}>
        <Pressable onPress={async () => {
          const vibration = { value: [0, 60, 20, 50], name: 'mild' }
          Vibration.vibrate(vibration.value);
          await AsyncStorage.setItemAsync(VIBRATION, JSON.stringify(vibration))
          setVibrate('mild')
        }}>
          <VibrationIcon size="22" color={vibrate === 'mild' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} level="mild" />
        </Pressable>
        <Pressable onPress={async () => {
          const vibration = { value: [0, 100, 80, 100], name: 'normal' }
          Vibration.vibrate(vibration.value);
          await AsyncStorage.setItemAsync(VIBRATION, JSON.stringify(vibration))
          setVibrate('normal')
        }}>
          <VibrationIcon size="22" color={vibrate === 'normal' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[400] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} level="normal" />
        </Pressable>
        <Pressable onPress={async () => {
          const vibration = { value: [0, 180, 50, 180], name: 'strong' }
          Vibration.vibrate(vibration.value);
          await AsyncStorage.setItemAsync(VIBRATION, JSON.stringify(vibration))
          setVibrate('strong')
        }}>
          <VibrationIcon size="22" color={vibrate === 'strong' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} level="strong" />
        </Pressable>
      </View>
    </View>
  )
}