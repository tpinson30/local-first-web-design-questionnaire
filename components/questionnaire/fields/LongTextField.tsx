"use client";

import type { LongTextItem, FieldAnswer } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";
import { useAutoGrow } from "@/lib/questionnaire/useAutoGrow";

export function LongTextField({
  fieldId,
  item,
  answer,
  dispatch,
}: {
  fieldId: string;
  item: LongTextItem;
  answer: FieldAnswer | undefined;
  dispatch: React.Dispatch<FormAction>;
}) {
  const value = answer?.v ?? "";
  const ref = useAutoGrow<HTMLTextAreaElement>(value);

  return (
    <div className="q">
      <label className="qt" htmlFor={fieldId}>
        {item.prompt}
        {item.hint ? <span className="hint">{item.hint}</span> : null}
      </label>
      <textarea
        id={fieldId}
        ref={ref}
        value={value}
        onChange={(e) => dispatch({ kind: "setText", key: fieldId, value: e.target.value })}
      />
    </div>
  );
}
