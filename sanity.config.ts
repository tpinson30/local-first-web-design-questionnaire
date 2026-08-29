"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";
import { projectId, dataset, apiVersion } from "./sanity/lib/env";

export default defineConfig({
  name: "website-questionnaire",
  title: "Website Questionnaire",
  basePath: "/studio",

  projectId,
  dataset,

  schema: {
    types: schemaTypes,
  },

  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
