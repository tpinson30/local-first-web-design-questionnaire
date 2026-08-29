import { getQuestionnaire } from "@/sanity/lib/content";
import { QuestionnaireApp } from "@/components/questionnaire/QuestionnaireApp";

export const revalidate = 30;

export default async function QuestionnairePage() {
  const data = await getQuestionnaire();
  return <QuestionnaireApp data={data} />;
}
