import { COLOR_NAMES, COLORS_DEFAULT, THEME_PREFERENCE, VIBRATION } from '@/lib/constants/constant';

import { setThemePreference, ThemePreference } from '@vonovak/react-native-theme-control';
import { useFonts } from 'expo-font';
import * as AsyncStorage from 'expo-secure-store';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';

SplashScreen.preventAutoHideAsync();

export function useInitializeTheme() {
  const [ready, setReady] = useState(false);

  const [loaded] = useFonts({
    'arial-rounded': require('@assets/fonts/ARIALROUNDEDMT.otf'),
    'arial-rounded-light': require('@assets/fonts/ARIALROUNDEDMTLIGHT.otf'),
    'arial-rounded-bold': require('@assets/fonts/ARLRDBD.otf'),
    'arial-rounded-extrabold': require('@assets/fonts/ARIALROUNDEDMTEXTRABOLD.otf'),
  });

  useEffect(() => {
    const initialize = async () => {
      try {
        const colorValue = await AsyncStorage.getItemAsync(COLORS_DEFAULT);
        if (!colorValue) {
          await AsyncStorage.setItemAsync(COLORS_DEFAULT, JSON.stringify(COLOR_NAMES));
        }

        const vibrate = await AsyncStorage.getItemAsync(VIBRATION)
        if (!vibrate) {
          const vibration = { value: [0, 100, 80, 100], name: 'normal' }
          await AsyncStorage.setItemAsync(VIBRATION, JSON.stringify(vibration))
        }

        const themeValue = await AsyncStorage.getItemAsync(THEME_PREFERENCE);
        setThemePreference(themeValue ? (JSON.parse(themeValue) as ThemePreference) : 'system');

      } catch (err) {
        console.error('Error inicializando la app:', err);
      } finally {
        SplashScreen.hide();
      }
    };

    initialize()
      .then(() => setReady(true));
  }, [loaded]);

  return ready;
}
