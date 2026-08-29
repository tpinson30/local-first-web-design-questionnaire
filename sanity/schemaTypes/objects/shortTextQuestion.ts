import { defineField, defineType } from "sanity";
import { EditIcon } from "@sanity/icons/Edit";

export const shortTextQuestion = defineType({
  name: "shortTextQuestion",
  title: "Short answer question",
  type: "object",
  icon: EditIcon,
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
    prepare: ({ title }) => ({ title, subtitle: "Short answer" }),
  },
});
