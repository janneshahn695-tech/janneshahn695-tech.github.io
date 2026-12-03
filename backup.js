import {EVENT_KEY as CALENDAR_KEY,UNDO_KEY as CALENDAR_UNDO_KEY,validCalendarList,validCalendarUndo,validCalendarPair} from './modules/calendar-state.mjs';
import {SHOPPING_KEY,UNDO_KEY,validShoppingList,validShoppingUndo,validShoppingPair} from './modules/shopping-state.mjs';
import {UserFacingError} from './feedback.js';
import {validSaved} from './modules/games-validation.mjs';
import {OWN_TEXTS_KEY,validOwnTexts} from './modules/texts-saved.mjs';
import {PROGRESS_KEY,validProgress} from './modules/help-progress.mjs';
import {DECOR_PROGRESS_KEY,validDecorProgress} from './modules/decor-progress.mjs';
import {DECOR_COMPLETIONS_KEY,validDecorCompletions} from './modules/decor-completions.mjs';
import {WORDS_LESSON_PROGRESS_KEY,validWordsLessonProgress} from './modules/words-lesson-progress.mjs';
import {RECIPE_COOKING_PROGRESS_KEY,validRecipeCookingProgress} from './modules/recipes-cooking-progress.mjs';
import {RECIPE_NOTES_KEY,validRecipeNotes} from './modules/recipes-notes.mjs';
import {HELP_NOTES_KEY,validHelpNotes} from './modules/help-notes.mjs';
import {HELP_PLAN_KEY,validHelpPlan} from './modules/help-plan.mjs';
import {DRAFT_KEY,validCalendarDraft} from './modules/calendar-draft-state.mjs';
import {PERSONAL_WORDS_KEY,validPersonalWords} from './modules/words-personal-state.mjs';
const forbidden = new Set(['__proto__', 'prototype', 'constructor']);
export function validKey(key) { return typeof key === 'string' && key.length > 0 && key.length <= 180 && !forbidden.has(key) && !/[\u0000-\u001f]/u.test(key); }
export function validateValue(value, depth = 0) {
  if (depth > 32) throw new UserFacingError('Die Sicherung ist zu tief verschachtelt.');
  if (value === null || typeof value === 'boolean') return;
  if (typeof value === 'string') { if (value.length > 200000) throw new UserFacingError('Ein Text ist zu groß.'); return; }
  if (typeof value === 'number' && Number.isFinite(value)) return;
  if (typeof value !== 'object') throw new UserFacingError('Ungültiger Wert in der Sicherung.');
  if (Array.isArray(value)) { if (value.length > 20000) throw new UserFacingError('Zu viele Einträge.'); for (const v of value) validateValue(v, depth + 1); return; }
  for (const [k, v] of Object.entries(value)) { if (forbidden.has(k)) throw new UserFacingError('Die Sicherung enthält einen unsicheren Schlüssel.'); validateValue(v, depth + 1); }
}
// Derived content is reloaded from the bundled release, never trusted from imports.
export const derivedKey = key => key.startsWith('catalog.') || key === 'words.online.saved.v1';
export const MAX_BACKUP_BYTES = 5000000;
export function validateRecord(key,value) {
  validateValue(value);
  const text=(v,max=400)=>typeof v==='string'&&v.length>0&&v.length<=max;
  const ids=v=>Array.isArray(v)&&v.every(x=>text(x))&&new Set(v).size===v.length;
  let valid=true;
  if(['recipes.favorites','decor.favorites','words.favorites','words.favourites','words.recent','texts.favorites','texts.favourites','calendar.dismissed'].includes(key))valid=ids(value);
  if(key==='help.device.v1')valid=['handy','tablet'].includes(value);
  if(key===PROGRESS_KEY)valid=validProgress(value);
  if(key===DECOR_PROGRESS_KEY)valid=validDecorProgress(value);
  if(key===DECOR_COMPLETIONS_KEY)valid=validDecorCompletions(value);
  if(key===WORDS_LESSON_PROGRESS_KEY)valid=validWordsLessonProgress(value);
  if(key===RECIPE_COOKING_PROGRESS_KEY)valid=validRecipeCookingProgress(value);
  if(key===RECIPE_NOTES_KEY)valid=validRecipeNotes(value);
  if(key===HELP_NOTES_KEY)valid=validHelpNotes(value);
  if(key===HELP_PLAN_KEY)valid=validHelpPlan(value);
  if(key===OWN_TEXTS_KEY)valid=validOwnTexts(value);
  if(key===PERSONAL_WORDS_KEY)valid=validPersonalWords(value);
  if(key===SHOPPING_KEY)valid=validShoppingList(value);
  if(key===UNDO_KEY)valid=validShoppingUndo(value);
  if(key===CALENDAR_KEY)valid=validCalendarList(value);
  if(key===CALENDAR_UNDO_KEY)valid=validCalendarUndo(value);
  if(key===DRAFT_KEY)valid=validCalendarDraft(value);
  if(key.startsWith('games.v1.'))valid=value===null||validSaved(value,key.slice('games.v1.'.length));
  if(!valid)throw new UserFacingError('Ungültige gespeicherte Daten. Bitte wählen Sie eine andere Sicherungsdatei. Es wurde nichts geändert.');
}
export function serializeBackup(data) {
  const clean={...data,records:data.records.filter(r=>!derivedKey(r.key))};
  const calendar=clean.records.find(r=>r.key===CALENDAR_KEY),undo=clean.records.find(r=>r.key===CALENDAR_UNDO_KEY);
  if((calendar||undo)&&!validCalendarPair(calendar?.value,undo?.value??null))throw new UserFacingError('Kalender und Rückgängigmachen passen nicht zusammen. Es wurde nichts geändert.');
  const text=JSON.stringify(clean);parseBackup(text);return text;
}
export function parseBackup(text) {
  if (typeof text !== 'string' || new TextEncoder().encode(text).length > 5000000) throw new UserFacingError('Die Sicherung ist zu groß (höchstens 5 MB).');
  let data; try { data = JSON.parse(text); } catch { throw new UserFacingError('Die Sicherung ist keine lesbare JSON-Datei.'); }
  if (!data || data.format !== 'mein-alltag') throw new UserFacingError('Das ist keine Mein-Alltag-Sicherung.');
  if (data.version !== 1) throw new UserFacingError('Diese Sicherungs-Version wird nicht unterstützt.');
  if (typeof data.createdAt !== 'string' || !Number.isFinite(Date.parse(data.createdAt))) throw new UserFacingError('Das Sicherungsdatum fehlt.');
  if (!Array.isArray(data.records) || data.records.length > 5000) throw new UserFacingError('Ungültige Sicherungseinträge.');
  const keys = new Set();
  for (const r of data.records) {
    if (!r || !validKey(r.key) || !Object.hasOwn(r, 'value')) throw new UserFacingError('Ungültiger Sicherungsschlüssel.');
    if (keys.has(r.key)) throw new UserFacingError('Ein Schlüssel ist doppelt vorhanden.');
    keys.add(r.key); validateValue(r.value);
    if(derivedKey(r.key))continue;
    validateRecord(r.key,r.value);

  }
  if(keys.has(SHOPPING_KEY)&&keys.has(UNDO_KEY)&&!validShoppingPair(data.records.find(r=>r.key===SHOPPING_KEY).value,data.records.find(r=>r.key===UNDO_KEY).value))throw new UserFacingError('Einkaufszettel und Rückgängigmachen passen nicht zusammen. Es wurde nichts geändert.');
  if(keys.has(CALENDAR_KEY)&&keys.has(CALENDAR_UNDO_KEY)&&!validCalendarPair(data.records.find(r=>r.key===CALENDAR_KEY).value,data.records.find(r=>r.key===CALENDAR_UNDO_KEY).value))throw new UserFacingError('Kalender und Rückgängigmachen passen nicht zusammen. Es wurde nichts geändert.');
  return {...data,records:data.records.filter(r=>!derivedKey(r.key))};
}
