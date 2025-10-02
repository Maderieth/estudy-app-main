import { User } from '@/database/types';
import { getUserFromStorage, removeUserFromStorage } from '@helpers/storage';
import { SQLiteDatabase } from 'expo-sqlite';
import { create } from 'zustand';
import { delayedSync } from './syncOnlineDB';



interface UserState {
  users: User[];
  user: string | null;
  getUser: () => Promise<string>
  removeUser: () => Promise<void>
  fetchUsers: (db: SQLiteDatabase) => Promise<User[]>;
  fetchUser: (db: SQLiteDatabase, id: string) => Promise<User | null>;
  fetchUserByEmail: (db: SQLiteDatabase, email: string) => Promise<User | null>;
  addUser: (db: SQLiteDatabase, user: User) => Promise<void>;
  updatedUser: (db: SQLiteDatabase, user: Omit<User, 'email' | 'name' | 'passowrd'>) => Promise<void>;
  deleteUser: (db: SQLiteDatabase, id: string) => Promise<void>;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  user: null,

  getUser: async () => {
    const id = await getUserFromStorage();
    set({ user: id })
    return id;
  },

  removeUser: async () => {
    await removeUserFromStorage();
    set({ user: undefined })
  },

  fetchUsers: async (db) => {
    return await db.getAllAsync<User>('SELECT * FROM users');
  },

  fetchUser: async (db: SQLiteDatabase, id: string) => {
    const result = await db.getFirstAsync<User>('SELECT * FROM users WHERE id = ?', id)
    return result
  },

  fetchUserByEmail: async (db, email) => {
    try {
      const result = await db.getFirstAsync<User>('SELECT * FROM users WHERE email = ?', email)
      return result
    } catch (e) { console.error('ERRORO', e); return null }
  },

  addUser: async (db, user) => {
    db.runAsync(
      'INSERT INTO users (id, family_name, given_name, name, email, photo, password) VALUES (?, ?, ?, ?, ?, ?, ?)',
      user.id,
      user?.family_name ?? '',
      user?.given_name ?? '',
      user?.name ?? '',
      user.email,
      user?.photo ?? '',
      user.password ?? null
    )
      .catch((e) => console.error('Errores -> ', e));
    await get().fetchUsers(db);
    delayedSync(db)

  },

  updatedUser: async (db, user) => {
    db.runAsync(
      'UPDATE users SET family_name = ?, given_name = ?, name = ?, photo = ? WHERE id = ?',
      user?.family_name ?? '',
      user?.given_name ?? '',
      user?.family_name + ' ' + user?.given_name,
      user?.photo ?? '',
      user.id,
    )
      .catch((e) => console.error('Errores -> ', e));
    await get().fetchUsers(db);
    delayedSync(db)
  },

  deleteUser: async (db, id) => {
    await db.runAsync('DELETE FROM users WHERE id = ?', id);
    await get().fetchUsers(db);
    delayedSync(db)
  },
}));
