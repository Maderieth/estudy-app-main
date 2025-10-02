import { ArrowDownIcon } from "@assets/icons";
import { COLORS } from "@const/constant";
import { ReactNode, useEffect } from "react";
import { PixelRatio, StyleProp, Text, useColorScheme, View, ViewStyle } from "react-native";
import Animated, { interpolate, useAnimatedStyle, withTiming } from "react-native-reanimated";
import SelectDropdown from "react-native-select-dropdown";
import { Title } from "./Title";

export function SelectInput({ data, isRequired, onErrorChange, onChangeSelect, selected, InputSize = 12, placeholder, icon, StyleInput, isAnimated = true }: {
  isRequired?: boolean;
  onErrorChange?: (hasError: boolean) => void; isAnimated?: boolean; icon?: ReactNode; InputSize?: number; StyleInput?: StyleProp<ViewStyle>; data: SelectedItemType[], onChangeSelect: (v: string) => void, selected: string | null, placeholder: string
}) {
  const theme = useColorScheme()

  useEffect(() => {
    onErrorChange?.(!selected);
  }, [selected]);

  return (
    <View style={{ marginBottom: 13, position: 'relative' }}>
      <SelectDropdown
        dropdownOverlayColor="transparent"
        defaultValue={data.find(dt => dt.value === selected)}
        onSelect={(item: { value: string, label: string }) => {
          onChangeSelect(item.value);
          if (isRequired) {
            onErrorChange?.(!item.value); // si no hay valor, hay error
          }
        }}
        data={data}
        renderButton={(selectedItem: SelectedItemType, isOpened) => {
          const ArrowSchedule = useAnimatedStyle(() => {
            const moveValue = interpolate(Number(isOpened), [0, 2], [2, 4]);
            const translateValue = withTiming(moveValue);
            const rotateValue = isOpened ? '0deg' : '-180deg';

            return {
              transform: [
                { translateX: translateValue },
                { rotate: withTiming(rotateValue) },
              ],
            };
          });

          return (
            <View style={[{
              paddingHorizontal: 9,
              paddingVertical: 15,
              overflow: 'hidden',
              borderWidth: 1.3,
              borderRadius: 12,
              borderColor: !!selected ? theme === 'light' ? COLORS.zinc[300] : COLORS.zinc[950] : theme === 'light' ? '#E20000' : '#A70000',
              backgroundColor: theme === 'light' ? COLORS.primary[50] : '#080B12', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
            }, StyleInput]}>
              {icon}
              <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={{
                  maxWidth: isAnimated ? '85%' : '100%',
                  fontSize: InputSize / PixelRatio.getFontScale(),
                  color: theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500],
                  fontFamily: 'arial-rounded-bold',
                }}>
                {selectedItem ? selectedItem.label : placeholder}
              </Text>
              {
                isAnimated && (
                  <Animated.View style={[{ position: 'absolute', right: 10 }, ArrowSchedule]} >
                    <ArrowDownIcon color={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[500]} size="20" />
                  </Animated.View>
                )
              }
            </View>
          );
        }}

        renderItem={(course: SelectedItemType, index, isSelected) => (
          <View key={index}>
            <Title title={course.label} variant="sm" style={{
              paddingHorizontal: 15,
              paddingVertical: 12,
              backgroundColor: isSelected ? COLORS.primary[600] : 'transparent', color: theme === 'light' ?
                isSelected ?
                  COLORS.zinc[100] : COLORS.zinc[500] :
                isSelected ?
                  COLORS.zinc[100] : COLORS.zinc[500],
            }} />
          </View>
        )}
        showsVerticalScrollIndicator={false}
        dropdownStyle={{
          minHeight: 48,
          height: 'auto',
          maxHeight: 150,
          backgroundColor: theme === 'light' ? COLORS.primary[100] : '#0C101B',
          borderRadius: 12,
        }}
      />
      {!!!selected && (
        <>
          <Title title='El campo es requerido' variant="xs-5" style={{
            fontFamily: 'arial-rounded-bold', color: theme === 'light' ? '#E20000' : '#A70000',
            marginLeft: 10, marginTop: 5
          }} />
        </>
      )}
    </View>
  )
}
