"use client";

import type { ShortTextItem, LongTextItem, FieldAnswer } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";

export function ShortTextField({
  fieldId,
  item,
  answer,
  dispatch,
}: {
  fieldId: string;
  item: ShortTextItem | LongTextItem;
  answer: FieldAnswer | undefined;
  dispatch: React.Dispatch<FormAction>;
}) {
  return (
    <div className="q">
      <label className="qt" htmlFor={fieldId}>
        {item.prompt}
        {item.hint ? <span className="hint">{item.hint}</span> : null}
      </label>
      <input
        id={fieldId}
        type="text"
        value={answer?.v ?? ""}
        onChange={(e) => dispatch({ kind: "setText", key: fieldId, value: e.target.value })}
      />
    </div>
  );
}
