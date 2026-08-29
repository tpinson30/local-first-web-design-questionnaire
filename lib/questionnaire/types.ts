// -- content shape, as fetched from Sanity ----------------------------------

export type SectionHeadingItem = { _key: string; _type: "sectionHeading"; text: string };
export type ShortTextItem = { _key: string; _type: "shortTextQuestion"; prompt: string; hint?: string };
export type LongTextItem = { _key: string; _type: "longTextQuestion"; prompt: string; hint?: string };
export type CheckboxItem = {
  _key: string;
  _type: "checkboxQuestion";
  prompt: string;
  hint?: string;
  options: string[];
  allowMultiple: boolean;
  allowOther: boolean;
};
export type TableItem = {
  _key: string;
  _type: "tableQuestion";
  prompt: string;
  hint?: string;
  columns: string[];
  initialRows: number;
};

export type QuestionItem = SectionHeadingItem | ShortTextItem | LongTextItem | CheckboxItem | TableItem;

export type QuestionnaireBusinessType = { _id: string; title: string };

export type QuestionnaireSection = {
  _id: string;
  title: string;
  blurb?: string;
  partId: string;
  businessTypeIds: string[];
  questions: QuestionItem[];
};

export type QuestionnairePart = {
  _id: string;
  title: string;
  note?: string;
  showBusinessTypePicker: boolean;
  sections: QuestionnaireSection[];
};

export type QuestionnaireData = {
  parts: QuestionnairePart[];
  businessTypes: QuestionnaireBusinessType[];
};

// -- answer state, kept locally in the browser -------------------------------

export type FieldAnswer = {
  v?: string;
  opts?: string[];
  other?: string;
  rows?: string[][];
};

export type FormState = {
  /** selected business type `_id`s */
  types: string[];
  /** keyed by `${sectionId}-${questionKey}` */
  answers: Record<string, FieldAnswer>;
};

export const EMPTY_FORM_STATE: FormState = { types: [], answers: {} };

export function answerKey(sectionId: string, questionKey: string): string {
  return `${sectionId}-${questionKey}`;
}

/** Rows the user hasn't touched (every cell blank) don't count as content. */
export function filledRows(rows: string[][] | undefined): string[][] {
  return (rows ?? []).filter((row) => row.some((cell) => cell.trim().length > 0));
}

export function isAnswered(answer: FieldAnswer | undefined): boolean {
  if (!answer) return false;
  return Boolean(answer.v || (answer.opts && answer.opts.length) || answer.other || filledRows(answer.rows).length);
}
