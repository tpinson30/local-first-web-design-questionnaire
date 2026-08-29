"use client";

import type { CheckboxItem, FieldAnswer } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";

export function CheckboxGroupField({
  fieldId,
  item,
  answer,
  dispatch,
}: {
  fieldId: string;
  item: CheckboxItem;
  answer: FieldAnswer | undefined;
  dispatch: React.Dispatch<FormAction>;
}) {
  const selected = answer?.opts ?? [];

  return (
    <div className="q">
      <fieldset>
        <legend>
          {item.prompt}
          {item.hint ? <span className="hint">{item.hint}</span> : null}
        </legend>
        <div className="opts">
          {item.options.map((option) => (
            <label className="chip" key={option}>
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() =>
                  dispatch({ kind: "toggleOption", key: fieldId, option, allowMultiple: item.allowMultiple })
                }
              />
              <span className="box" />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {item.allowOther ? (
          <input
            type="text"
            placeholder="Something else? Add it here"
            value={answer?.other ?? ""}
            onChange={(e) => dispatch({ kind: "setOther", key: fieldId, value: e.target.value })}
          />
        ) : null}
      </fieldset>
    </div>
  );
}
