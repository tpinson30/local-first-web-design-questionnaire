import type { StructureResolver } from "sanity/structure";

/**
 * Custom desk structure so editing the questionnaire reads as three short,
 * purposeful lists (Parts, Sections, Business Types) instead of Sanity's
 * default alphabetical schema-type dump.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Parts")
        .child(S.documentTypeList("questionnairePart").title("Parts").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.listItem()
        .title("Sections")
        .child(S.documentTypeList("questionnaireSection").title("Sections").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.divider(),
      S.listItem()
        .title("Business Types")
        .child(S.documentTypeList("questionnaireBusinessType").title("Business Types").defaultOrdering([{ field: "order", direction: "asc" }])),
    ]);
