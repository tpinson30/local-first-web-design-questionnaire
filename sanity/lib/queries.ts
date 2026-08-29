import { defineQuery } from "next-sanity";

/**
 * One combined fetch: parts, their visible sections (with questions), and
 * the visible business types for the picker. Sections carry `partId` /
 * `businessTypeIds` as plain strings rather than expanded objects — the
 * frontend groups sections under their part and resolves visibility itself,
 * since it already needs the full business-type list for the picker chips.
 */
export const questionnaireQuery = defineQuery(`{
  "parts": *[_type == "questionnairePart"] | order(order asc) {
    _id,
    title,
    note,
    showBusinessTypePicker
  },
  "sections": *[_type == "questionnaireSection" && visible == true] | order(order asc) {
    _id,
    title,
    blurb,
    "partId": part._ref,
    "businessTypeIds": coalesce(businessTypes[]->._id, []),
    questions[]{
      _key,
      _type,
      _type == "sectionHeading" => { text },
      _type in ["shortTextQuestion", "longTextQuestion"] => { prompt, hint },
      _type == "checkboxQuestion" => { prompt, hint, options, allowMultiple, allowOther },
      _type == "tableQuestion" => { prompt, hint, columns, initialRows }
    }
  },
  "businessTypes": *[_type == "questionnaireBusinessType" && visible == true] | order(order asc) {
    _id,
    title
  }
}`);
