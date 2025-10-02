import { Course, CourseGroupActivities } from '@/database/types';
import { getUserFromStorage } from '@helpers/storage';
import { SQLiteDatabase } from 'expo-sqlite';
import uuid from 'react-native-uuid';
import { create } from 'zustand';
import { delayedSync } from './syncOnlineDB';

interface CourseState {
  courses: Course[];
  user_id: string | null,
  getUser: () => Promise<void>
  fetchCourses: (db: SQLiteDatabase) => Promise<Course[]>;
  fetchCourseGroupByActivities: (db: SQLiteDatabase, course: string) => Promise<CourseGroupActivities>;
  fetchCourse: (db: SQLiteDatabase, id: string) => Promise<Course | null>;
  addCourse: (db: SQLiteDatabase, course: Omit<Course, 'id'>) => Promise<void>;
  deleteCourse: (db: SQLiteDatabase, id: string) => Promise<void>;
  updateCourse: (db: SQLiteDatabase, course: Omit<Course, 'user_id'>) => Promise<void>;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  user_id: null,

  getUser: async () => {
    const user = await getUserFromStorage();
    set({ user_id: user });
  },

  fetchCourseGroupByActivities: async (db, course) => {
    if (!get().user_id) {
      await get().getUser();
    }


    return await db.getFirstAsync<CourseGroupActivities>(`
      SELECT cr.*, COUNT(ac.id) as activity_total
      FROM courses as cr
      LEFT JOIN activities as ac ON cr.id = ac.course_id
      WHERE cr.id = ? AND
      cr.user_id = ?
      GROUP BY ac.course_id;`, course, get().user_id) as CourseGroupActivities

  },

  fetchCourses: async (db) => {
    if (!get().user_id) {
      await get().getUser();
    }
    delayedSync(db)
    return await db.getAllAsync<Course>('SELECT * FROM courses where user_id = ?', get().user_id);
    // set({ courses: result });
  },

  fetchCourse: async (db, id: string) => {
    const result = await db.getFirstAsync<Course>('SELECT * FROM courses WHERE id = ?', id)
    return result
  },

  addCourse: async (db, course) => {
    const id = uuid.v4();
    await db.runAsync(
      'INSERT INTO courses (id, name, abreviature, category, docente, color, user_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      id,
      course.name,
      course.abreviature,
      course.category,
      course.docente,
      course.color,
      course.user_id
    )

    await get().fetchCourses(db);
    
  },

  deleteCourse: async (db, id) => {
    await db.runAsync('DELETE FROM courses WHERE id = ?', id);
    await get().fetchCourses(db);
    
  },

  updateCourse: async (db, course) => {
    // await db.runAsync('UPDATE courses set is_check = ? where id = ?', course.is_check, course.id)
    await get().fetchCourses(db);
    
  }
}));
