import { openDB } from 'idb';

const DB_NAME = 'fabricCanvasDB';
const STORE_NAME = 'canvasStore';

export async function getDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
}

export async function saveCanvasData(key: string, data: any) {
  const db = await getDB();
  await db.put(STORE_NAME, data, key);
}

export async function loadCanvasData(key: string) {
  const db = await getDB();
  return await db.get(STORE_NAME, key);
}

export async function removeCanvasData(key: string) {
  const db = await getDB();
  await db.delete(STORE_NAME, key);
}
