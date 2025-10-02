import { COLORS } from "@const/constant";
import { useEffect } from "react";
import { PixelRatio, StyleProp, useColorScheme, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function LoadingLetters({ letters, size = 16, style }: { size?: number, letters: string[], style: StyleProp<ViewStyle> }) {
  return (
    <View style={[{ margin: 'auto', flexDirection: 'row', gap: 10 }, style]}>
      {letters.map((letter, index) => (
        <Letter key={index} size={size} letter={letter} delay={index * 100} />
      ))}
    </View>
  );
}

function Letter({ letter, delay, size }: { size:number, letter: string; delay: number }) {
  const theme = useColorScheme()
  const opacity = useSharedValue(0.4);

  const animatedStyles = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(1, { duration: 900 }),
        -1,
        true
      )
    );
  }, []);

  return (
    <Animated.Text 
      style={[
        { fontSize: size / PixelRatio.getFontScale(), fontFamily: 'arial-rounded-bold', color: theme === 'light' ? COLORS.zinc[900] : COLORS.zinc[200] },
        animatedStyles,
      ]}
    >
      {letter}
    </Animated.Text>
  );
}
