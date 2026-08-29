"use client";

import type { QuestionnairePart, FormState, QuestionnaireBusinessType } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";
import { isSectionVisible } from "@/lib/questionnaire/visibility";
import { BusinessTypePicker } from "./BusinessTypePicker";
import { SectionCard } from "./SectionCard";

export function PartSection({
  part,
  businessTypes,
  state,
  dispatch,
}: {
  part: QuestionnairePart;
  businessTypes: QuestionnaireBusinessType[];
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
}) {
  const visibleSections = part.sections.filter((s) => isSectionVisible(s, state.types));

  return (
    <>
      <div className="part">
        <h2>{part.title}</h2>
        <div className="rule" />
        {part.note ? <p>{part.note}</p> : null}
      </div>

      {part.showBusinessTypePicker ? (
        <BusinessTypePicker businessTypes={businessTypes} selected={state.types} dispatch={dispatch} />
      ) : null}

      {part.sections.map((section) => {
        const sectionNumber = visibleSections.findIndex((s) => s._id === section._id) + 1;
        return (
          <SectionCard
            key={section._id}
            section={section}
            sectionNumber={sectionNumber || visibleSections.length + 1}
            state={state}
            dispatch={dispatch}
          />
        );
      })}
    </>
  );
}
