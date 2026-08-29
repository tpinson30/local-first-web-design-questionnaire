import { defineArrayMember, defineField, defineType } from "sanity";
import { UlistIcon } from "@sanity/icons/Ulist";

export const tableQuestion = defineType({
  name: "tableQuestion",
  title: "Repeatable table question",
  type: "object",
  icon: UlistIcon,
  fields: [
    defineField({
      name: "prompt",
      title: "Question",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "hint",
      title: "Hint",
      type: "string",
      description: "Optional small helper text shown under the question.",
    }),
    defineField({
      name: "columns",
      title: "Columns",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Column headers, in order, e.g. \"Service\", \"Duration\", \"Price\".",
      validation: (rule) => rule.min(1).error("Add at least one column"),
    }),
    defineField({
      name: "initialRows",
      title: "Rows shown initially",
      type: "number",
      description: "How many blank rows appear before someone clicks \"Add another row\".",
      initialValue: 3,
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: { title: "prompt" },
    prepare: ({ title }) => ({ title, subtitle: "Repeatable table" }),
  },
});
