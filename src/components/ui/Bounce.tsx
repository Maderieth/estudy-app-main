import { COLORS } from "@const/constant";
import { useEffect } from "react";
import { StyleProp, useColorScheme, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";

export default function BounceAnimated({ style, opacityProps = 0.5 }: { style: StyleProp<ViewStyle>, opacityProps?: number }) {
  const opacity = useSharedValue(opacityProps);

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
    <Animated.View style={[{ backgroundColor: COLORS.zinc[300] }, style, animatedStyles]}>
    </Animated.View>
  );
}
