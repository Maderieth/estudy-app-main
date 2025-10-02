import { SQLiteDatabase } from "expo-sqlite";

export const delayedSync = (db: SQLiteDatabase, delay = 5000) => {
  setTimeout(() => {
    db.syncLibSQL().catch((e) => console.error("❌ Error en sync:", e));
  }, delay);
};