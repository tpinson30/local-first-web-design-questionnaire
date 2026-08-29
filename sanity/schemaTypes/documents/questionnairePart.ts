import { defineField, defineType } from "sanity";
import { DocumentsIcon } from "@sanity/icons/Documents";

export const questionnairePart = defineType({
  name: "questionnairePart",
  title: "Questionnaire Part",
  type: "document",
  icon: DocumentsIcon,
  fields: [
    defineField({
      name: "title",
      title: "Part title",
      type: "string",
      description: "e.g. \"Part 1 — General\".",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "note",
      title: "Intro note",
      type: "text",
      rows: 3,
      description: "Short description shown under the part title.",
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 0,
    }),
    defineField({
      name: "showBusinessTypePicker",
      title: "Show business-type picker",
      type: "boolean",
      description: "Turn on to render the industry chip-picker before this part's sections.",
      initialValue: false,
    }),
  ],
  orderings: [
    { title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title" },
  },
});
