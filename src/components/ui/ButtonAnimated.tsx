import { ReactNode, useEffect } from "react";
import { StyleProp, Vibration, ViewStyle } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

type ButtonProps = {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  loading?: boolean;
  activeScale?: number;
  pressBackgroundColor: string;
  backgroundColor: string;
  opacity?: number;
  borderRadius?: number;
  onLongPress?: () => void;
};

export function ButtonAnimated({
  children,
  style,
  activeScale = 0.97,
  backgroundColor,
  pressBackgroundColor,
  onLongPress,
  onPress,
  disabled = false,
  loading = false,
  opacity = 0.85,
  borderRadius = 20,
}: ButtonProps) {
  const scale = useSharedValue(1);
  const background = useSharedValue(backgroundColor);
  const opacityElement = useSharedValue(1);
  const isPressed = useSharedValue(false);

  // Control de opacidad si está disabled o loading
  useEffect(() => {
    opacityElement.value = withTiming(disabled || loading ? opacity : 1, {
      duration: 200,
      easing: Easing.out(Easing.ease),
    });
  }, [disabled, loading, opacity]);

  const gesture = Gesture.Tap()
    .maxDuration(1000)
    .onTouchesDown(() => {
      if (!isPressed.value && !disabled && !loading) {
        isPressed.value = true;
        scale.value = withSpring(activeScale, { damping: 20, stiffness: 100 });
        background.value = withTiming(pressBackgroundColor, {
          duration: 150,
          easing: Easing.out(Easing.ease),
        });
      }
    })
    .onTouchesUp(() => {
      if (isPressed.value && !disabled && !loading && onPress) {
        runOnJS(onPress)();
      }
    })
    .onFinalize(() => {
      if (isPressed.value && !disabled && !loading) {
        isPressed.value = false;
        scale.value = withSpring(1, { damping: 12, stiffness: 120 });
        background.value = withTiming(backgroundColor, {
          duration: 150,
          easing: Easing.out(Easing.ease),
        });
      }
    });

  const longPressGesture = Gesture.LongPress()
    .minDuration(500)
    .onStart(() => {
      if (!disabled && !loading && onLongPress) {
        runOnJS(onLongPress)();
      }
    });

  const ButtonStyle = useAnimatedStyle(() => {
    return {
      overflow: "hidden",
      borderRadius: borderRadius,
      transform: [{ scale: scale.value }],
      backgroundColor: background.value,
      opacity: opacityElement.value,
    };
  });

  const combinedGesture = Gesture.Race(gesture, longPressGesture);

  return (
    <GestureDetector gesture={!disabled && !loading ? combinedGesture : Gesture.Tap()}>
      <Animated.View style={[style, ButtonStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}
