import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

export const longTextQuestion = defineType({
  name: "longTextQuestion",
  title: "Long answer question",
  type: "object",
  icon: DocumentTextIcon,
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
  ],
  preview: {
    select: { title: "prompt" },
    prepare: ({ title }) => ({ title, subtitle: "Long answer" }),
  },
});
