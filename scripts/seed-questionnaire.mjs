// One-time seed: extracts the original hardcoded MODEL from
// website-questionnaire.html and writes it out as NDJSON documents matching
// the new Sanity schema, so the questionnaire launches with the original
// content already in place instead of an empty Studio.
//
// Usage: node scripts/seed-questionnaire.mjs > scripts/seed-questionnaire.ndjson

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(path.join(rootDir, "website-questionnaire.html"), "utf8");

const match = html.match(/const MODEL = (\[[\s\S]*?\n\]);/);
if (!match) throw new Error("Could not find MODEL in website-questionnaire.html");

// The MODEL literal is trusted local content (our own file), so evaluating
// it directly is the simplest reliable way to turn it into a real JS value
// without hand-transcribing ~150 questions.
const MODEL = new Function(`return ${match[1]};`)();

let keyCounter = 0;
const key = () => `k${(keyCounter++).toString(36)}`;

const docs = [];

// -- business types (Part 2's picker chips) --------------------------------
const businessTypeIdByKey = new Map();
const part2 = MODEL.find((p) => p.picker);
part2.sections.forEach((sec, i) => {
  const id = `businessType-${sec.key}`;
  businessTypeIdByKey.set(sec.key, id);
  docs.push({
    _id: id,
    _type: "questionnaireBusinessType",
    title: sec.label,
    order: i,
    visible: true,
  });
});

// -- parts + sections + questions ------------------------------------------
function toQuestionDoc(item) {
  if (item.sub) {
    return { _key: key(), _type: "sectionHeading", text: item.sub };
  }
  const base = { _key: key(), prompt: item.q, hint: item.h };
  switch (item.t) {
    case "s":
      return { ...base, _type: "shortTextQuestion" };
    case "l":
      return { ...base, _type: "longTextQuestion" };
    case "c":
      return {
        ...base,
        _type: "checkboxQuestion",
        options: item.o,
        allowMultiple: item.one !== true,
        allowOther: item.other !== false,
      };
    case "t":
      return {
        ...base,
        _type: "tableQuestion",
        columns: item.cols,
        initialRows: item.rows,
      };
    default:
      throw new Error(`Unknown item type: ${item.t}`);
  }
}

MODEL.forEach((part, partIndex) => {
  const partId = `part-${partIndex + 1}`;
  docs.push({
    _id: partId,
    _type: "questionnairePart",
    title: part.part,
    note: part.note,
    order: partIndex,
    showBusinessTypePicker: Boolean(part.picker),
  });

  part.sections.forEach((sec, secIndex) => {
    const sectionId = `section-${sec.id}`;
    docs.push({
      _id: sectionId,
      _type: "questionnaireSection",
      title: sec.title,
      blurb: sec.blurb,
      part: { _type: "reference", _ref: partId },
      order: secIndex,
      businessTypes: sec.key
        ? [{ _key: key(), _type: "reference", _ref: businessTypeIdByKey.get(sec.key) }]
        : undefined,
      visible: true,
      questions: sec.items.map(toQuestionDoc),
    });
  });
});

process.stdout.write(docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
