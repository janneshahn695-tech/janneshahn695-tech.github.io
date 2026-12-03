import { currentLessons as lessons } from '../data/help-lessons.js';
export const DEVICE_KEY = 'help.device.v1';
export function validDevice(value) { return value === 'handy' || value === 'tablet'; }
export async function selectDevice(store, next) {
  if (next !== undefined) {
    if (!validDevice(next)) throw new Error('Unbekanntes Gerät');
    await store.set(DEVICE_KEY, next);
    return next;
  }
  const saved = await store.get(DEVICE_KEY, 'handy');
  return validDevice(saved) ? saved : 'handy';
}
export function lessonForDevice(id, device) {
  if (!validDevice(device)) throw new Error('Unbekanntes Gerät');
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) throw new Error('Lektion nicht gefunden');
  return { ...lesson, ...lesson.devices[device], device };
}
