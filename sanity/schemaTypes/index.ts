import { sectionHeading } from "./objects/sectionHeading";
import { shortTextQuestion } from "./objects/shortTextQuestion";
import { longTextQuestion } from "./objects/longTextQuestion";
import { checkboxQuestion } from "./objects/checkboxQuestion";
import { tableQuestion } from "./objects/tableQuestion";
import { questionnaireBusinessType } from "./documents/questionnaireBusinessType";
import { questionnairePart } from "./documents/questionnairePart";
import { questionnaireSection } from "./documents/questionnaireSection";

export const schemaTypes = [
  // objects
  sectionHeading,
  shortTextQuestion,
  longTextQuestion,
  checkboxQuestion,
  tableQuestion,
  // documents
  questionnaireBusinessType,
  questionnairePart,
  questionnaireSection,
];
