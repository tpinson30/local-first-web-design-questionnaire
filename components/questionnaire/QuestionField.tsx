"use client";

import type { QuestionItem, FieldAnswer } from "@/lib/questionnaire/types";
import type { FormAction } from "@/lib/questionnaire/reducer";
import { ShortTextField } from "./fields/ShortTextField";
import { LongTextField } from "./fields/LongTextField";
import { CheckboxGroupField } from "./fields/CheckboxGroupField";
import { TableField } from "./fields/TableField";

export function QuestionField({
  fieldId,
  item,
  answer,
  dispatch,
}: {
  fieldId: string;
  item: QuestionItem;
  answer: FieldAnswer | undefined;
  dispatch: React.Dispatch<FormAction>;
}) {
  switch (item._type) {
    case "sectionHeading":
      return <div className="sub">{item.text}</div>;
    case "shortTextQuestion":
      return <ShortTextField fieldId={fieldId} item={item} answer={answer} dispatch={dispatch} />;
    case "longTextQuestion":
      return <LongTextField fieldId={fieldId} item={item} answer={answer} dispatch={dispatch} />;
    case "checkboxQuestion":
      return <CheckboxGroupField fieldId={fieldId} item={item} answer={answer} dispatch={dispatch} />;
    case "tableQuestion":
      return <TableField fieldId={fieldId} item={item} answer={answer} dispatch={dispatch} />;
  }
}
