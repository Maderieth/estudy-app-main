import { Reminder } from "@/database/types";
import { COLORS } from "@/lib/constants/constant";
import { useReminderStore } from "@/store/reminderStore";
import { CheckIcon, TrashIcon } from "@assets/icons";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { Pressable, useColorScheme, PixelRatio } from "react-native";
import { AdvancedCheckbox } from "react-native-advanced-checkbox";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

export function ReminderItem({ reminder: { is_check, name, id }, handleLoad }: { reminder: Omit<Reminder, 'user_id'>, handleLoad: () => void }) {
  const theme = useColorScheme();
  const db = useSQLiteContext();
  const { deleteReminder, updateReminder } = useReminderStore()
  const [check, setCheck] = useState(is_check);
  const [disabeld, setDisabled] = useState(false);
  const translateY = useSharedValue(-20);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withTiming(0, { duration: 300 });
    opacity.value = withTiming(1, { duration: 300 });
  }, []);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[{
      paddingVertical: 2,
      paddingHorizontal: 4,
      width: '100%',
      flexDirection: 'row',
      display: 'flex',
      position: 'relative',
      gap: '2%'
    }, style]}>
      <AdvancedCheckbox
        value={check}
        onValueChange={async (check) => {
          if (typeof check === "boolean") {
            setCheck(check)
            await updateReminder(db, { id, is_check: check, name })
          }
        }}
        animationType="bounce"
        label={name}
        labelStyle={{
          fontSize: 13 / PixelRatio.getFontScale(),
          color: check ? (theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]) : (theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]),
          fontFamily: 'arial-rounded-bold',
        }}
        checkedColor={theme === 'light' ? COLORS.primary[600] : COLORS.primary[400]}
        uncheckedColor={theme === 'light' ? COLORS.zinc[700] : COLORS.zinc[400]}
        size={18}
        containerStyle={{ marginVertical: 0, marginRight: 'auto' }}
        checkBoxStyle={{ borderRadius: 7 }}
        checkMarkContent={<CheckIcon color={check ? "#fff" : 'transparent'} size={13} />}
      />
      <Pressable
        disabled={disabeld}
        style={{
          display: 'flex',
          alignContent: 'center',
          position: 'relative',
          width: '14%',
          paddingVertical: 5,
          justifyContent: 'center',
          minWidth: 'auto',
          borderRadius: 20,
          maxWidth: '50%',
          backgroundColor: COLORS.zinc[100],
          borderColor: 'blue',
          zIndex: 20,
          opacity: disabeld ? 0.5 : 1
        }}
        onPress={() => { setDisabled(true); deleteReminder(db, id).then(() => { setDisabled(false); handleLoad() }) }}
      >
        <TrashIcon style={{ marginHorizontal: 'auto' }} size={16} color='red' />
      </Pressable>
    </Animated.View>
  )
}