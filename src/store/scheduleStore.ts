import { Schedule } from '@/database/types';
import { getUserFromStorage } from '@helpers/storage';
import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { create } from 'zustand';
import { delayedSync } from './syncOnlineDB';

interface ScheduleState {
  schedules: Schedule[];
  user_id: string | null;
  getUser: () => Promise<void>
  fetchSchedules: (db: SQLiteDatabase) => Promise<void>;
  fetchSchedulesOfDay: (db: SQLiteDatabase, days: { in: string, out: string }) => Promise<{ id: string, day_week: string, check_in_time: string, check_out_time: string, abreviature: string, docente: string, name: string }[]>;
  fetchSchedule: (db: SQLiteDatabase, id: string) => Promise<Schedule | null>;
  addSchedule: (db: SQLiteDatabase, schedule: Omit<Schedule, 'id'>) => Promise<void>;
  deleteSchedule: (db: SQLiteDatabase, id: string) => Promise<void>;
  updateSchedule: (db: SQLiteDatabase, schedule: Omit<Schedule, 'course_id'>) => Promise<void>;
}

export const useScheduleStore = create<ScheduleState>((set, get) => ({
  schedules: [],
    user_id: null,
  
    getUser: async () => {
      const user = await getUserFromStorage();
      set({ user_id: user });
    },

  fetchSchedules: async (db) => {
    await get().getUser();
    const id = get().user_id;
    const result = await db.getAllAsync<Schedule>(`select sh.* from schedules as sh inner join courses as cr on sh.course_id = cr.id where cr.user_id = ?`, id);
    delayedSync(db)
    set({ schedules: result });
  },

  fetchSchedule: async (db, id: string) => {
    const result = await db.getFirstAsync<Schedule>('SELECT * FROM schedules WHERE id = ?', id)
    return result
  },

  addSchedule: async (db, schedule) => {
    const id = uuid.v4();
    await db.runAsync(
      'INSERT INTO schedules (id, day_week, check_in_time, check_out_time, type, code, course_id, id_push_notify) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      id,
      schedule.day_week,
      schedule.check_in_time,
      schedule.check_out_time,
      schedule.type,
      schedule.code,
      schedule.course_id,
      schedule.id_push_notify
    )

    await get().fetchSchedules(db);
    
  },

  deleteSchedule: async (db, id) => {
    await db.runAsync('DELETE FROM schedules WHERE id = ?', id);
    await get().fetchSchedules(db);
  },

  updateSchedule: async (db, schedule) => {
    // await db.runAsync('UPDATE schedules set is_check = ? where id = ?', schedule.is_check, schedule.id)
    await get().fetchSchedules(db);
    
  },

  fetchSchedulesOfDay: async (db, days) => {
    await get().getUser();
    const user = get().user_id;
    const data = await db.getAllAsync<{ id: string, day_week: string, check_in_time: string, check_out_time: string, abreviature: string, docente: string, name: string }>
    (`select sh.day_week, sh.check_in_time,sh.check_out_time, cr.abreviature, cr.name, cr.docente, cr.id 
      from schedules as sh inner join courses as cr on sh.course_id = cr.id 
      where sh.day_week in(?,?) AND cr.user_id = ?`,
      days.in,
      days.out,
      user
    );
    return data;
  },

}));
