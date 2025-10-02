import { Reminder } from '@/database/types';
import { getUserFromStorage } from '@helpers/storage';
import * as Notification from 'expo-notifications';
import { SQLiteDatabase, SQLiteRunResult } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { create } from 'zustand';
import { delayedSync } from './syncOnlineDB';

interface ReminderState {
  reminder: Reminder[];
  user_id: string | null,
  getUser: () => Promise<void>
  fetchReminders: (db: SQLiteDatabase) => Promise<Reminder[]>;
  fetchReminder: (db: SQLiteDatabase, id: string) => Promise<Reminder | null>;
  addReminder: (db: SQLiteDatabase, reminder: Omit<Reminder, 'id' | 'user_id'>) => Promise<void>;
  deleteReminder: (db: SQLiteDatabase, id: string) => Promise<void>;
  updateReminder: (db: SQLiteDatabase, reminder: Omit<Reminder, 'user_id'>) => Promise<void>;
  updateReminderCheckByIdNotify: (db: SQLiteDatabase, id: string) => SQLiteRunResult
}

export const useReminderStore = create<ReminderState>((set, get) => ({
  reminder: [],
  user_id: null,

  getUser: async () => {
    const user = await getUserFromStorage();
    set({ user_id: user });
  },

  fetchReminders: async (db) => {
    if (!get().user_id) {
      await get().getUser();
    }

    const result = await db.getAllAsync<Reminder>('SELECT * FROM reminders WHERE user_id = ?', get().user_id ?? null);
    set({ reminder: result })
    delayedSync(db)
    return result;
  },

  fetchReminder: async (db, id: string) => {
    const result = await db.getFirstAsync<Reminder>('SELECT * FROM reminders WHERE id = ?', id)
    return result
  },

  addReminder: async (db, reminder) => {
    if (!get().user_id) {
      await get().getUser();
    }
    const id = uuid.v4();
    await db.runAsync(
      'INSERT INTO reminders (id, name, end_date, is_check, user_id, id_push_notify) VALUES (?, ?, ?, ?, ?, ?)',
      id,
      reminder.name,
      reminder.end_date ?? null,
      Number(reminder.is_check),
      get().user_id,
      reminder.id_push_notify ?? null
    )
      .catch((e) => console.error('Errores de mierda', e));

    await get().fetchReminders(db);
    
  },

  deleteReminder: async (db, id) => {
    const result = await db.getFirstAsync<Reminder>('SELECT * FROM reminders WHERE id = ?', id)
    await db.runAsync('DELETE FROM reminders WHERE id = ?', id);
    try {
      if (result?.id_push_notify) {
        await Notification.cancelScheduledNotificationAsync(result?.id_push_notify as string)
      }
    } catch (error) {
      console.error('Error de que no se encuentra', error)
    }
    await get().fetchReminders(db);
  },

  updateReminder: async (db, reminder) => {
    await db.runAsync('UPDATE reminders set is_check = ? where id = ?', reminder.is_check, reminder.id)
    await get().fetchReminders(db);
  },

  updateReminderCheckByIdNotify: (db, id) => {
    const rest = db.runSync(
      `UPDATE reminders SET is_check = 1 WHERE id_push_notify = ? AND is_check = 0`,
      id,
    );

    get().fetchReminders(db);
    return rest;
  }
}));
