"use client";

import { useCallback, useEffect, useReducer, useRef, useState } from "react";
import { formReducer } from "./reducer";
import { EMPTY_FORM_STATE } from "./types";
import { clearFormState, loadFormState, saveFormState } from "./storage";

const AUTOSAVE_DELAY_MS = 250;

export function useQuestionnaireState() {
  const [state, dispatch] = useReducer(formReducer, EMPTY_FORM_STATE);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hydrated = useRef(false);

  // Load once on mount (client-only — localStorage doesn't exist on the server).
  useEffect(() => {
    dispatch({ kind: "hydrate", state: loadFormState() });
    hydrated.current = true;
  }, []);

  // Debounced autosave, matching the original form's 250ms save().
  useEffect(() => {
    if (!hydrated.current) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      const ok = saveFormState(state);
      setSaveFailed(!ok);
      if (ok) setSavedAt(new Date());
    }, AUTOSAVE_DELAY_MS);
    return () => clearTimeout(saveTimer.current);
  }, [state]);

  // Belt-and-braces: flush on tab close, same as the original's beforeunload handler.
  useEffect(() => {
    const flush = () => saveFormState(state);
    window.addEventListener("beforeunload", flush);
    return () => window.removeEventListener("beforeunload", flush);
  }, [state]);

  const reset = useCallback(() => {
    clearFormState();
    dispatch({ kind: "reset" });
    setSavedAt(null);
  }, []);

  return { state, dispatch, savedAt, saveFailed, reset };
}
