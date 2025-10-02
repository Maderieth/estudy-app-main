import { useEffect } from 'react';
import { StatusBar, useColorScheme, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export default function SplashFallback() {
  const theme = useColorScheme();
  const opacity = useSharedValue(0.5);

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    opacity.value =
      withRepeat(
        withTiming(0.75, { duration: 900 }),
        -1,
        true
      )
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme === 'light' ? "#e4edfa" : '#252527',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <StatusBar backgroundColor={theme === 'light' ? "#e4edfa" : '#252527'} />
      <Animated.Image style={[{ height: 200, width: 200 }, animatedStyles]} source={require('../../assets/splash-icon.png')} />
    </View>
  );
}
