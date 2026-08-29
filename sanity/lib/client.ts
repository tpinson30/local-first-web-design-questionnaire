import { createClient } from "next-sanity";
import { projectId, dataset, apiVersion } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Studio edits should show up immediately for the person filling out the
  // form — this isn't a high-traffic site, so skip the CDN's cache lag.
  useCdn: false,
});
