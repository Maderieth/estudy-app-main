import { capitalizeFirstLetter } from '@lib/helpers/timeUtils';
import * as Notification from 'expo-notifications';

export async function notifyByInterval({ time }: { time: number }) {
  return await Notification.scheduleNotificationAsync({
    content: {
      title: "Notificación de prueba",
      body: "¿Se muestra esto?",
      sound: "default",
      color: "#1f5faa"
    },
    trigger: {
      channelId: 'default',
      type: Notification.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: time
    },
  })
}

export async function notifyByDateTime(date: Date, title: string, body: string) {
  return await Notification.scheduleNotificationAsync({
    content: {
      title,
      subtitle: '🔔 Recordatorio de actividad',
      body,
      sound: "default",
      color: "#1f5faa"
    },
    trigger: {
      channelId: 'default',
      type: Notification.SchedulableTriggerInputTypes.DATE,
      date
    },
  })
}

export async function notifyByWeekDayTime({ weekday, hour, time, course, codigo, type }: { weekday: number, hour: number, course: string, codigo: string, type: string, time: string }) {
  return await Notification.scheduleNotificationAsync({
    content: {
      title: "📚 Recordatorio de Clase",
      subtitle: course + " - " + capitalizeFirstLetter(type) + " " + codigo,
      body: 'Comienza a las ' + time.split(' ')[0] + ' ¡No llegues tarde!',
      sound: "default",
      color: "#1f5faa"
    },
    trigger: {
      channelId: 'default',
      type: Notification.SchedulableTriggerInputTypes.WEEKLY,
      weekday,
      hour,
      minute: 0
    },
  })
}

export async function removeNofity(id: string) {
  await Notification.cancelScheduledNotificationAsync(id)
}