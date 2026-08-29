import { defineField, defineType } from "sanity";
import { TextIcon } from "@sanity/icons/Text";

export const sectionHeading = defineType({
  name: "sectionHeading",
  title: "Sub-heading",
  type: "object",
  icon: TextIcon,
  fields: [
    defineField({
      name: "text",
      title: "Heading text",
      type: "string",
      description: "A small divider within a section, e.g. \"The basics\" or \"Your menu\".",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "text" },
    prepare: ({ title }) => ({ title: `— ${title} —`, subtitle: "Sub-heading" }),
  },
});
