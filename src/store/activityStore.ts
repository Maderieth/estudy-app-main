import { Activity, ActivityOnCourse } from '@/database/types';
import { removeNofity } from '@components/NotifyPush';
import { StatusActivity } from '@const/constant';
import { getUserFromStorage } from '@helpers/storage';
import { SQLiteDatabase, SQLiteRunResult } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { create } from 'zustand';
import { delayedSync } from './syncOnlineDB';

interface ActivityState {
  activities: Activity[];
  user_id: string | null;
  getUser: () => Promise<void>
  fetchActivitys: (db: SQLiteDatabase, activity?: string, course?: string, status?: string, fecha?: string) => Promise<ActivityOnCourse[]>;
  fetchActivity: (db: SQLiteDatabase, id: string) => Promise<Activity | null>;
  addActivity: (db: SQLiteDatabase, activity: Omit<Activity, 'id'>) => Promise<void>;
  deleteActivity: (db: SQLiteDatabase, id: string, push: string | null) => Promise<void>;
  updateActivity: (db: SQLiteDatabase, activity: Omit<Activity, 'user_id' | 'course_id' | 'is_notify'>) => Promise<void>;
  updateActivityStatusById: (db: SQLiteDatabase, id: string) => Promise<SQLiteRunResult>
}

export const useActivityStore = create<ActivityState>((set, get) => ({
  activities: [],
  user_id: null,

  getUser: async () => {
    const user = await getUserFromStorage();
    set({ user_id: user });
  },

  fetchActivitys: async (db, actividad, course, status, fecha) => {
    if (!get().user_id) {
      await get().getUser();
    }
    delayedSync(db)

    let query = `
      SELECT ac.*, cr.abreviature, cr.name AS course, cr.docente, cr.color, cr.category
      FROM activities as ac
      INNER JOIN courses as cr ON ac.course_id = cr.id
      WHERE cr.user_id = ?`;

    const params: any[] = [get().user_id];

    if (actividad) {
      query += ` AND ac.name LIKE ?`;
      params.push(`%${actividad}%`);
    }

    if (course) {
      query += ` AND cr.id = ?`;
      params.push(course);
    }

    if (status) {
      query += ` AND ac.status = ?`;
      params.push(status);
    }

    if (fecha) {
      query += ` AND DATE(ac.end_date) = ?`;
      params.push(fecha);
    }

    const result = await db.getAllAsync<ActivityOnCourse>(query, ...params);
    return result;
  },

  fetchActivity: async (db, id: string) => {
    const result = await db.getFirstAsync<Activity>('SELECT * FROM activities WHERE id = ?', id)
    return result
  },

  addActivity: async (db, activity) => {
    const id = uuid.v4();
    await db.runAsync(
      'INSERT INTO activities (id, name, type, status, end_date, is_notify, description, course_id,id_push_notify, reminder) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?)',
      id,
      activity.name,
      activity.type,
      activity.status,
      activity.end_date,
      activity.is_notify,
      activity.description,
      activity.course_id,
      activity.id_push_notify ?? null,
      activity.reminder
    )

    await get().fetchActivitys(db);
    
  },

  deleteActivity: async (db, id, push) => {
    await db.runAsync('DELETE FROM activities WHERE id = ?', id);
    await removeNofity(push as string)
    await get().fetchActivitys(db);
    
  },

  updateActivity: async (db, activitie) => {
    try {
      await db.runAsync('UPDATE activities set name = ?, type = ?, status = ?, reminder = ?, end_date = ?, description = ?, id_push_notify = ? where id = ?',
        activitie.name,
        activitie.type,
        activitie.status,
        activitie.reminder,
        activitie.end_date,
        activitie.description,
        activitie.id_push_notify || null,
        activitie.id)
      await get().fetchActivitys(db);
    } catch (error) {
      console.error('ERRORES', error)
    } finally {
      
    }
  },

  updateActivityStatusById: async (db, id) => {
    const rst = await db.runAsync(
      `UPDATE activities SET status = ? WHERE id_push_notify = ? AND status = ?`,
      StatusActivity[1].value,
      id,
      StatusActivity[0].value
    );
    
    return rst;
  }
}));