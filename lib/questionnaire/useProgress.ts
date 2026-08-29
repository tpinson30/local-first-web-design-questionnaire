import { useMemo } from "react";
import type { FormState, QuestionnaireData } from "./types";
import { answerKey, isAnswered } from "./types";
import { isSectionVisible } from "./visibility";

export type SectionProgress = { done: number; total: number };

export function useProgress(data: QuestionnaireData, state: FormState) {
  return useMemo(() => {
    let done = 0;
    let total = 0;
    const bySection: Record<string, SectionProgress> = {};

    data.parts.forEach((part) => {
      part.sections.forEach((section) => {
        if (!isSectionVisible(section, state.types)) return;
        let sd = 0;
        let st = 0;
        section.questions.forEach((item) => {
          if (item._type === "sectionHeading") return;
          st += 1;
          if (isAnswered(state.answers[answerKey(section._id, item._key)])) sd += 1;
        });
        bySection[section._id] = { done: sd, total: st };
        done += sd;
        total += st;
      });
    });

    const percent = total ? Math.round((done / total) * 100) : 0;
    return { percent, bySection };
  }, [data, state]);
}
