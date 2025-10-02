import { ColorsPreference } from "@components/Profile/preference/Colors";
import { ThemesPreference } from "@components/Profile/preference/theme";
import { VibrationPreference } from "@components/Profile/preference/Vibration";
import { Title } from "@components/ui/Title";
import { COLORS } from "@const/constant";
import { useColorScheme, View } from "react-native";

export function Preference() {
  const theme = useColorScheme();
  return (
    <View style={[{ position: 'relative', gap: 5, zIndex: 2, flex: 1 }]}>
      <Title title="Preferencias" variant="h4" style={{
        color: theme === 'light' ? COLORS.zinc[50] : COLORS.primary[100],
        opacity: theme === 'dark' ? 0.75 : 1,
        marginBottom: 5
      }} />
      <View style={{
        flexDirection: 'row', gap: 15, width: '100%', flexWrap: 'wrap',
        backgroundColor: theme === 'light' ? COLORS.zinc[50] : '#1a1c2c', padding: 18, borderRadius: 20, paddingVertical: 25, elevation: 3,
      }}>
        <ThemesPreference />
        <ColorsPreference />
        <VibrationPreference />
        {/* <SoundPreference /> */}

      </View>
    </View>
  )
}