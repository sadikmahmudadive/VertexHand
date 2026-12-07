/* Server-side Firestore REST reader for SSR and dynamic metadata.
   Reads `site/content` directly via Firestore REST API when NEXT_PUBLIC_FIREBASE_PROJECT_ID
   is set, and falls back gracefully to DEFAULT_CONTENT otherwise. */

import { cache } from "react";
import { cloneDefaultContent, mergeSiteContent } from "./defaultContent";

function decodeFirestoreValue(val) {
  if (!val || typeof val !== "object") return null;
  if ("stringValue" in val) return val.stringValue;
  if ("booleanValue" in val) return val.booleanValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("nullValue" in val) return null;
  if ("timestampValue" in val) return val.timestampValue;
  if ("arrayValue" in val) {
    return (val.arrayValue.values || []).map(decodeFirestoreValue);
  }
  if ("mapValue" in val) {
    const out = {};
    const fields = val.mapValue.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return null;
}

export const getServerSiteContent = cache(async function getServerSiteContent() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) {
    return cloneDefaultContent();
  }

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    projectId,
  )}/databases/(default)/documents/site/content`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      return cloneDefaultContent();
    }
    const json = await res.json();
    if (!json?.fields) {
      return cloneDefaultContent();
    }
    const decoded = {};
    for (const [k, v] of Object.entries(json.fields)) {
      decoded[k] = decodeFirestoreValue(v);
    }
    return mergeSiteContent(decoded);
  } catch {
    return cloneDefaultContent();
  }
});
