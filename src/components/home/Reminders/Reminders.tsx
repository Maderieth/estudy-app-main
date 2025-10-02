import { Reminder } from "@/database/types";
import { COLORS } from "@/lib/constants/constant";
import { useReminderStore } from "@/store/reminderStore";
import { PlusIcon } from "@assets/icons";
import { Title } from "@components/ui/Title";
import { EventBus } from "@lib/EventBus";
import { useNavigation } from "@react-navigation/native";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useState } from "react";
import { StyleSheet, useColorScheme, View } from "react-native";
import { CopilotStep, walkthroughable } from "react-native-copilot";
import Animated, { useAnimatedStyle, withTiming } from "react-native-reanimated";
import { AddReminder } from "./Add";
import { ReminderItem } from "./Reminder";

const CopilotView = walkthroughable(View);

export function Reminders() {
  const navigation = useNavigation()
  const db = useSQLiteContext();
  const theme = useColorScheme();
  const { fetchReminders } = useReminderStore();
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const loadReminders = () => {
    fetchReminders(db)
      .then((d) => {
        const parsed = d.map(r => ({ ...r, is_check: Boolean(r.is_check) }));
        setReminders(parsed);
      })
  }

  useEffect(() => {
    loadReminders();

    const unsubscribeFocus = navigation.addListener('focus', loadReminders);

    let timeoutId: NodeJS.Timeout;

    const handleReminderUpdate = () => {
      if (timeoutId) clearTimeout(timeoutId); // limpiar si ya había uno pendiente

      timeoutId = setTimeout(() => {
        loadReminders();
      }, 5000);
    };

    EventBus.on('updatedReminder', handleReminderUpdate);

    return () => {
      unsubscribeFocus(); // Quita el listener de navegación
      EventBus.off('updatedReminder', handleReminderUpdate); // Quita el listener global
    };
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: withTiming(0, { duration: 300 }) }],
    opacity: withTiming(1, { duration: 300 }),
  }), []);

  return (
    <CopilotStep text="Aquí puedes previsualizar tus recordatorios y agregarlos para recibir notificaciones más adelante." order={7} name="reminder-list">
      <CopilotView style={{ marginBottom: 20 }}>
        <View style={{ width: '100%', flexDirection: 'row', height: 50, borderRadius: 25, justifyContent: 'space-between', alignItems: 'center' }}>
          <Title title='Recordatorios' variant="h4/5" style={{ color: theme === 'light' ? COLORS.primary[600] : COLORS.primary[300] }} />
          <AddReminder handleReminders={loadReminders}
            styleLinear={{
              ...StyleSheet.absoluteFillObject,
              borderRadius: 25
            }}
            colorLinear={[
              theme === 'light' ? COLORS.zinc[400] : '#33426b',
              theme === 'light' ? COLORS.zinc[700] : '#11121C'
            ]}
            styleButton={{
              paddingVertical: 6,
              paddingHorizontal: 15,
              alignItems: 'center',
              justifyContent: 'center',
            }} childrenButton={
              <View style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <PlusIcon color="#fff" size="14" />
                <Title title='Recordatorio' weight="normal" variant="sm" style={{ marginLeft: 5, color: theme === 'light' ? '#fff' : COLORS.primary[100] }} />
              </View>
            } />
        </View>
        <Animated.View style={[{
          width: 'auto',
          backgroundColor: theme === 'light' ? '#fff' : '#1a1c2c',
          borderRadius: 20,
          padding: 10,
          paddingVertical: 15,
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          maxHeight: 250,
          overflow: 'hidden',
        }, animatedStyle,
        ]}>
          {
            reminders.length === 0 ?
              (<Title title='No hay recordatorios' variant="sm" style={{ textAlign: 'center', color: theme === 'light' ? COLORS.zinc[500] : COLORS.zinc[200] }} />)
              :
              reminders.map(reminder => (
                <ReminderItem
                  key={reminder.id}
                  reminder={{ ...reminder }}
                  handleLoad={loadReminders}
                />))
          }
        </Animated.View>
      </CopilotView>
    </CopilotStep>
  )
}