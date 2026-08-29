"use client";

import type { QuestionnaireBusinessType } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";

export function BusinessTypePicker({
  businessTypes,
  selected,
  dispatch,
}: {
  businessTypes: QuestionnaireBusinessType[];
  selected: string[];
  dispatch: React.Dispatch<FormAction>;
}) {
  return (
    <section className="card picker">
      <div className="head">
        <h3>What kind of business is it?</h3>
      </div>
      <p className="blurb">Tick everything that applies. The matching questions will appear below.</p>
      <div className="opts">
        {businessTypes.map((type) => (
          <label className="chip" key={type._id}>
            <input
              type="checkbox"
              checked={selected.includes(type._id)}
              onChange={() => dispatch({ kind: "toggleType", id: type._id })}
            />
            <span className="box" />
            <span>{type.title}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
