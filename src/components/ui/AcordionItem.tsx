import { ReactNode } from "react";
import { useColorScheme, View, ViewStyle } from "react-native";
import Animated, { SharedValue, useAnimatedStyle, useDerivedValue, useSharedValue, withTiming } from "react-native-reanimated";

export function AccordionItem({
  isExpanded,
  children,
  viewKey,
  name,
  style,
}: { isExpanded: SharedValue<boolean>, children: ReactNode, viewKey: string, style: ViewStyle, name?: ReactNode }) {
  const theme = useColorScheme()
  const height = useSharedValue(0);

  const derivedHeight = useDerivedValue(() =>
    withTiming((height.value) * Number(isExpanded.get()), {
      duration: 800,
    })
  );
  const bodyStyle = useAnimatedStyle(() => ({
    height: derivedHeight.value,
  }));

  return (
    <View key={`accordionItem_${viewKey}`} style={style}>
      {name}
      <Animated.View
        style={[{ overflow: 'hidden', width: '100%' }, bodyStyle]}>
        <View
          onLayout={(e) => {
            height.value = e.nativeEvent.layout.height;
          }}
          style={{
            width: '100%',
            position: 'absolute',
            alignItems: 'center',
          }}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}