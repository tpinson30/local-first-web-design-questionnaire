"use client";

import type { QuestionnaireSection, FormState } from "@/lib/questionnaire/types";
import { answerKey } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";
import { isSectionVisible } from "@/lib/questionnaire/visibility";
import { QuestionField } from "./QuestionField";

export function SectionCard({
  section,
  sectionNumber,
  state,
  dispatch,
}: {
  section: QuestionnaireSection;
  sectionNumber: number;
  state: FormState;
  dispatch: React.Dispatch<FormAction>;
}) {
  // Rendered even when hidden (rather than unmounted) so answers already
  // typed into a business-type-gated section survive re-toggling the picker.
  const visible = isSectionVisible(section, state.types);

  return (
    <section id={`sec-${section._id}`} className={`card${visible ? "" : " hidden"}`}>
      <div className="head">
        <span className="num">{sectionNumber}</span>
        <h3>{section.title}</h3>
      </div>
      {section.blurb ? <p className="blurb">{section.blurb}</p> : null}
      {section.questions.map((item) => (
        <QuestionField
          key={item._key}
          fieldId={answerKey(section._id, item._key)}
          item={item}
          answer={item._type === "sectionHeading" ? undefined : state.answers[answerKey(section._id, item._key)]}
          dispatch={dispatch}
        />
      ))}
    </section>
  );
}
