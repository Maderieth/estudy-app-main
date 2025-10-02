import { SQLiteDatabase } from "expo-sqlite";

export const InitializeDB = async (db: SQLiteDatabase) => {
  // try { await db.syncLibSQL(); } catch (e) { console.info('Error onInit syncing libSQL:', e) }

  let result = await db.getFirstAsync<{ user_version: number } | null>('PRAGMA user_version');
  let currentDbVersion = result?.user_version ?? 0;

  if (currentDbVersion >= 1) {
    console.info("No migration needed, DB version: ", currentDbVersion);
    return;
  } else if (currentDbVersion === 0) {

    try {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          family_name TEXT ,
          given_name TEXT ,
          name TEXT ,
          email TEXT NOT NULL,
          photo TEXT ,
          password TEXT
        );
      `);
    } catch (error) {
      console.error('Unable to create User table ->', error)
    }

    try {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS courses (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          abreviature TEXT NOT NULL,
          category TEXT NOT NULL,
          docente TEXT NOT NULL,
          color TEXT NOT NULL,
          user_id TEXT,
          FOREIGN KEY(user_id) REFERENCES users(id)
        );
      `);
    } catch (error) {
      console.error('Unable to create Course table ->', error)
    }

    try {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS schedules (
          id TEXT PRIMARY KEY,
          day_week TEXT NOT NULL,
          check_in_time TEXT NOT NULL,
          check_out_time TEXT NOT NULL,
          type TEXT,
          code TEXT,
          id_push_notify TEXT,
          reminder TEXT,
          course_id TEXT NOT NULL,
          FOREIGN KEY(course_id) REFERENCES courses(id)
        );
      `);
    } catch (error) {
      console.error('Unable to create Schedule table ->', error)
    }

    try {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS activities (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          type TEXT NOT NULL,
          status TEXT NOT NULL,
          end_date TEXT NOT NULL,
          is_notify BOOLEAN,
          description TEXT,
          id_push_notify TEXT,
          course_id TEXT NOT NULL,
          FOREIGN KEY(course_id) REFERENCES courses(id)
        );
      `);
    } catch (error) {
      console.error('Unable to create Activity table ->', error)
    }

    try {
      await db.execAsync(`
          CREATE TABLE IF NOT EXISTS reminders (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            end_date TEXT,
            is_check BOOLEAN,
            id_push_notify TEXT,
            user_id TEXT NOT NULL,
            FOREIGN KEY(user_id) REFERENCES users(id)
          );
       `);
    } catch (error) {
      console.error('Unable to create Reminder table ->', error)
    }
    console.info("Initial migration applied, Database version: ", 1)
    currentDbVersion = 1;
  } else if (currentDbVersion === 1) {
    // Add migration steps for upgrading from version 1 to a higher version.
  } else {
    console.error('Database version: ', currentDbVersion);
  }
  await db.execAsync(`PRAGMA user_version = ${1}`)

}