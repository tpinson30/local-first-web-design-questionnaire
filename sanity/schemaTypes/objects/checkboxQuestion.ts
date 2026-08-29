import { defineArrayMember, defineField, defineType } from "sanity";
import { CheckmarkCircleIcon } from "@sanity/icons/CheckmarkCircle";

export const checkboxQuestion = defineType({
  name: "checkboxQuestion",
  title: "Checkbox chips question",
  type: "object",
  icon: CheckmarkCircleIcon,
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
      name: "options",
      title: "Choices",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.min(1).error("Add at least one choice"),
    }),
    defineField({
      name: "allowMultiple",
      title: "Allow multiple selections",
      type: "boolean",
      description: "Turn off to make this a single-choice question.",
      initialValue: true,
    }),
    defineField({
      name: "allowOther",
      title: "Allow a free-text \"other\"",
      type: "boolean",
      description: "Adds a text box under the choices for anything not listed.",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "prompt" },
    prepare: ({ title }) => ({ title, subtitle: "Checkbox chips" }),
  },
});
