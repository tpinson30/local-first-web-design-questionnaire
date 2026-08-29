import type { QuestionnaireData, FormState, FieldAnswer } from "./types";
import { answerKey, filledRows } from "./types";
import { isSectionVisible } from "./visibility";

/**
 * Builds the same plain-text summary the original static form produced —
 * this is what gets downloaded, copied, and emailed. Question numbering is
 * computed from array position (rather than stored) so it stays correct no
 * matter how content gets reordered in Studio.
 */
export function buildAnswersText(data: QuestionnaireData, state: FormState): string {
  const businessNameAnswer = firstShortTextAnswer(data, state);
  const out: string[] = [];

  out.push((businessNameAnswer || "Website questionnaire").toUpperCase());
  out.push("Website questionnaire — completed " + new Date().toLocaleDateString());

  const typeNames = data.businessTypes.filter((t) => state.types.includes(t._id)).map((t) => t.title);
  if (typeNames.length) out.push("Business type: " + typeNames.join(", "));
  out.push("");

  data.parts.forEach((part) => {
    const sectionBlocks: string[] = [];

    part.sections
      .filter((section) => isSectionVisible(section, state.types))
      .forEach((section, sectionIndex) => {
        const lines: string[] = [];
        let questionNumber = 0;

        section.questions.forEach((item) => {
          if (item._type === "sectionHeading") return;
          questionNumber += 1;
          const key = answerKey(section._id, item._key);
          const answer = state.answers[key];
          if (!answer) return;

          const value = formatAnswerValue(answer);
          if (!value) return;

          const label = `${sectionIndex + 1}.${questionNumber}`;
          lines.push(`  ${label}  ${item.prompt}\n     ${value.replace(/\n\s*/g, "\n     ").trim()}`);
        });

        if (lines.length) {
          sectionBlocks.push(`${sectionIndex + 1}. ${section.title.toUpperCase()}\n${lines.join("\n\n")}`);
        }
      });

    if (sectionBlocks.length) {
      const bar = "=".repeat(52);
      out.push(`${bar}\n${part.title.toUpperCase()}\n${bar}\n\n${sectionBlocks.join("\n\n")}`);
    }
  });

  return out.join("\n\n");
}

function formatAnswerValue(answer: FieldAnswer): string {
  let value = "";
  if (answer.v) value = answer.v;
  if (answer.opts) value = answer.opts.join(", ");
  if (answer.other) value += (value ? " — also: " : "") + answer.other;
  const rows = filledRows(answer.rows);
  if (rows.length) value = "\n" + rows.map((row) => "     • " + row.filter(Boolean).join("  |  ")).join("\n");
  return value;
}

/** Mirrors the original's use of item "1.1" (business name) as the document title/filename. */
export function firstShortTextAnswer(data: QuestionnaireData, state: FormState): string | undefined {
  const firstSection = data.parts[0]?.sections[0];
  const firstQuestion = firstSection?.questions.find((q) => q._type !== "sectionHeading");
  if (!firstSection || !firstQuestion) return undefined;
  return state.answers[answerKey(firstSection._id, firstQuestion._key)]?.v;
}

export function slugifyBusinessName(name: string): string {
  return name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
}
