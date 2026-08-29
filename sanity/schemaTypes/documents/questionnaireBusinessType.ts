import { defineField, defineType } from "sanity";
import { TagIcon } from "@sanity/icons/Tag";

export const questionnaireBusinessType = defineType({
  name: "questionnaireBusinessType",
  title: "Business Type",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      title: "Picker label",
      type: "string",
      description: "Shown as a chip in the business-type picker, e.g. \"Restaurant, café or bar\".",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower numbers appear first in the picker.",
      initialValue: 0,
    }),
    defineField({
      name: "visible",
      title: "Show in picker",
      type: "boolean",
      description: "Turn this off to remove it from the picker without deleting it.",
      initialValue: true,
    }),
  ],
  orderings: [
    { title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", hidden: "visible" },
    prepare: ({ title, hidden }) => ({ title: hidden === false ? `${title} (hidden)` : title }),
  },
});
