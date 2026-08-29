import { client } from "./client";
import { questionnaireQuery } from "./queries";
import type { QuestionnaireData, QuestionnairePart, QuestionnaireSection } from "@/lib/questionnaire/types";

type RawResult = {
  parts: Omit<QuestionnairePart, "sections">[];
  sections: QuestionnaireSection[];
  businessTypes: QuestionnaireData["businessTypes"];
};

export async function getQuestionnaire(): Promise<QuestionnaireData> {
  const raw = await client.fetch<RawResult>(questionnaireQuery);

  const parts: QuestionnairePart[] = raw.parts.map((part) => ({
    ...part,
    sections: raw.sections.filter((section) => section.partId === part._id),
  }));

  return { parts, businessTypes: raw.businessTypes };
}
