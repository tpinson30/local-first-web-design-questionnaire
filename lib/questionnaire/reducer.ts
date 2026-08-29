import type { FieldAnswer, FormState } from "./types";
import { EMPTY_FORM_STATE } from "./types";

export type FormAction =
  | { kind: "hydrate"; state: FormState }
  | { kind: "toggleType"; id: string }
  | { kind: "setText"; key: string; value: string }
  | { kind: "toggleOption"; key: string; option: string; allowMultiple: boolean }
  | { kind: "setOther"; key: string; value: string }
  | { kind: "setTableCell"; key: string; rowIndex: number; colIndex: number; value: string }
  | { kind: "reset" };

function withAnswer(state: FormState, key: string, update: (answer: FieldAnswer) => FieldAnswer): FormState {
  const current = state.answers[key] ?? {};
  const next = update(current);
  return { ...state, answers: { ...state.answers, [key]: next } };
}

export function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.kind) {
    case "hydrate":
      return action.state;

    case "toggleType": {
      const has = state.types.includes(action.id);
      return { ...state, types: has ? state.types.filter((t) => t !== action.id) : [...state.types, action.id] };
    }

    case "setText":
      return withAnswer(state, action.key, (a) => ({ ...a, v: action.value }));

    case "toggleOption":
      return withAnswer(state, action.key, (a) => {
        const opts = a.opts ?? [];
        const has = opts.includes(action.option);
        if (action.allowMultiple) {
          return { ...a, opts: has ? opts.filter((o) => o !== action.option) : [...opts, action.option] };
        }
        return { ...a, opts: has ? [] : [action.option] };
      });

    case "setOther":
      return withAnswer(state, action.key, (a) => ({ ...a, other: action.value }));

    case "setTableCell":
      return withAnswer(state, action.key, (a) => {
        const rows = (a.rows ?? []).map((r) => [...r]);
        while (rows.length <= action.rowIndex) rows.push([]);
        const row = rows[action.rowIndex];
        while (row.length <= action.colIndex) row.push("");
        row[action.colIndex] = action.value;
        return { ...a, rows };
      });

    case "reset":
      return EMPTY_FORM_STATE;

    default:
      return state;
  }
}
