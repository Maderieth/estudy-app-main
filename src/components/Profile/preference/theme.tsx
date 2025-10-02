import { DefaultThemeIcon, MoonIcon, SunIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import { COLORS, THEME_PREFERENCE } from "@const/constant";
import { setThemePreference, ThemePreference, useThemePreference } from "@vonovak/react-native-theme-control";
import * as AsyncStorage from "expo-secure-store";
import { useCallback } from "react";
import { Pressable, useColorScheme, View } from "react-native";

export function ThemesPreference() {
  const themePreference = useThemePreference();
  const theme = useColorScheme();



  const handleTheme = useCallback((theme: ThemePreference) => {
    AsyncStorage.setItem(THEME_PREFERENCE, JSON.stringify(theme))
    setThemePreference(theme);
  }, [themePreference]);

  return (
    <View style={{ width: '100%', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
      <Title title="Tema" variant="h6" style={{ color: theme === 'light' ? COLORS.zinc[800] : COLORS.zinc[200] }} />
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
        <Pressable onPress={() => handleTheme('dark')}>
          <MoonIcon size="22" color={themePreference === 'dark' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[400] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} focused={themePreference === 'dark'} />
        </Pressable>
        <Pressable onPress={() => handleTheme('system')}>
          <DefaultThemeIcon size="22" color={themePreference === 'system' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[400] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} />
        </Pressable>
        <Pressable onPress={() => handleTheme('light')}>
          <SunIcon size="22" color={themePreference === 'light' ? theme === 'light' ? COLORS.primary[600] : COLORS.primary[400] : theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[400]} focused={themePreference === 'light'} />
        </Pressable>
      </View>
    </View>
  )
}