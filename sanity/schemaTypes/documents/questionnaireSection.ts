import { defineArrayMember, defineField, defineType } from "sanity";
import { StackCompactIcon } from "@sanity/icons/StackCompact";

export const questionnaireSection = defineType({
  name: "questionnaireSection",
  title: "Questionnaire Section",
  type: "document",
  icon: StackCompactIcon,
  fields: [
    defineField({
      name: "title",
      title: "Section title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "blurb",
      title: "Blurb",
      type: "text",
      rows: 2,
      description: "Optional short description shown under the section title.",
    }),
    defineField({
      name: "part",
      title: "Belongs to part",
      type: "reference",
      to: [{ type: "questionnairePart" }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Position within its part. Lower numbers appear first.",
      initialValue: 0,
    }),
    defineField({
      name: "businessTypes",
      title: "Only show for these business types",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "questionnaireBusinessType" }] })],
      description: "Leave empty to always show this section. Add one or more to only show it when a matching business type is selected.",
    }),
    defineField({
      name: "visible",
      title: "Show on website",
      type: "boolean",
      description: "Turn this off to hide the section without deleting it.",
      initialValue: true,
    }),
    defineField({
      name: "questions",
      title: "Questions",
      type: "array",
      of: [
        defineArrayMember({ type: "sectionHeading" }),
        defineArrayMember({ type: "shortTextQuestion" }),
        defineArrayMember({ type: "longTextQuestion" }),
        defineArrayMember({ type: "checkboxQuestion" }),
        defineArrayMember({ type: "tableQuestion" }),
      ],
    }),
  ],
  orderings: [
    { title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "part.title" },
  },
});
