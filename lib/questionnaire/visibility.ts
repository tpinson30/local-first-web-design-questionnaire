import type { QuestionnaireSection } from "./types";

/** A section with no business types attached is always shown. */
export function isSectionVisible(section: QuestionnaireSection, selectedTypes: string[]): boolean {
  if (section.businessTypeIds.length === 0) return true;
  return section.businessTypeIds.some((id) => selectedTypes.includes(id));
}
