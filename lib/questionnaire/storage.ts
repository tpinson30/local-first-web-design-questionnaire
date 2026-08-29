import { EMPTY_FORM_STATE, type FormState } from "./types";

export const STORAGE_KEY = "webq-v2";

export function loadFormState(): FormState {
  if (typeof window === "undefined") return EMPTY_FORM_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_FORM_STATE;
    const parsed = JSON.parse(raw);
    return { types: parsed.types ?? [], answers: parsed.answers ?? {} };
  } catch {
    return EMPTY_FORM_STATE;
  }
}

export function saveFormState(state: FormState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearFormState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
