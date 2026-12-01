"use client";

import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getFirebaseDb, isFirebaseConfigured } from "./firebase";
import { cloneDefaultContent, mergeSiteContent } from "./defaultContent";

export const SITE_COLLECTION = "site";
export const SITE_DOC_ID = "content";
export const ADMINS_COLLECTION = "admins";
export const MEDIA_COLLECTION = "media";

const LOCAL_CONTENT_KEY = "vertexhand_site_content_v1";
const LOCAL_MEDIA_KEY = "vertexhand_media_assets_v1";
const LOCAL_EVENT = "vertexhand-content-updated";

function readLocalContent() {
  if (typeof window === "undefined") return cloneDefaultContent();
  try {
    const raw = window.localStorage.getItem(LOCAL_CONTENT_KEY);
    if (!raw) return cloneDefaultContent();
    return mergeSiteContent(JSON.parse(raw));
  } catch {
    return cloneDefaultContent();
  }
}

function writeLocalContent(content) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(content));
    window.dispatchEvent(new CustomEvent(LOCAL_EVENT, { detail: content }));
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchSiteContent() {
  if (!isFirebaseConfigured) {
    return { content: readLocalContent(), source: "local", exists: false };
  }
  const db = getFirebaseDb();
  const ref = doc(db, SITE_COLLECTION, SITE_DOC_ID);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    return { content: cloneDefaultContent(), source: "default", exists: false };
  }
  return {
    content: mergeSiteContent(snap.data()),
    source: "firestore",
    exists: true,
    updatedAt: snap.data().updatedAt || null,
    updatedBy: snap.data().updatedBy || "",
  };
}

export function subscribeSiteContent(onData, onError) {
  if (!isFirebaseConfigured) {
    const sync = () => onData(readLocalContent());
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(LOCAL_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(LOCAL_EVENT, sync);
    };
  }
  const db = getFirebaseDb();
  const ref = doc(db, SITE_COLLECTION, SITE_DOC_ID);
  return onSnapshot(
    ref,
    (snap) => {
      if (snap.exists()) {
        onData(mergeSiteContent(snap.data()));
      } else {
        onData(cloneDefaultContent());
      }
    },
    (err) => {
      if (onError) onError(err);
    },
  );
}

export async function saveSiteContent(content, updatedBy = "admin@mail.com") {
  const clean = mergeSiteContent(content);
  if (!isFirebaseConfigured) {
    writeLocalContent(clean);
    return { savedTo: "local", content: clean };
  }
  const db = getFirebaseDb();
  const ref = doc(db, SITE_COLLECTION, SITE_DOC_ID);
  await setDoc(ref, {
    ...clean,
    updatedAt: serverTimestamp(),
    updatedBy: String(updatedBy || "admin@mail.com"),
  });
  return { savedTo: "firestore", content: clean };
}

export async function ensureAdminProfile(user) {
  if (!isFirebaseConfigured || !user) return;
  const db = getFirebaseDb();
  const ref = doc(db, ADMINS_COLLECTION, user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        email: user.email || "",
        role: "admin",
        createdAt: serverTimestamp(),
      });
    }
  } catch {
    // Rules may restrict admin doc creation to bootstrapped admin email
  }
}

/* ── Media Library (Cloudinary records in Firestore / local fallback) ── */

export async function listMediaAssets() {
  if (!isFirebaseConfigured) {
    if (typeof window === "undefined") return [];
    try {
      return JSON.parse(window.localStorage.getItem(LOCAL_MEDIA_KEY) || "[]");
    } catch {
      return [];
    }
  }
  const db = getFirebaseDb();
  const q = query(collection(db, MEDIA_COLLECTION), orderBy("uploadedAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function recordMediaAsset(asset) {
  const id =
    asset.publicId?.replace(/[^a-zA-Z0-9_-]/g, "_") ||
    `media_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

  const record = {
    url: String(asset.url || ""),
    publicId: String(asset.publicId || ""),
    name: String(asset.name || "image"),
    format: String(asset.format || ""),
    width: Number(asset.width || 0),
    height: Number(asset.height || 0),
    bytes: Number(asset.bytes || 0),
    uploadedBy: String(asset.uploadedBy || ""),
  };

  if (!isFirebaseConfigured) {
    const list = await listMediaAssets();
    const next = [{ id, ...record, uploadedAt: new Date().toISOString() }, ...list];
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LOCAL_MEDIA_KEY, JSON.stringify(next));
    }
    return { id, ...record };
  }

  const db = getFirebaseDb();
  await setDoc(doc(db, MEDIA_COLLECTION, id), {
    ...record,
    uploadedAt: serverTimestamp(),
  });
  return { id, ...record };
}

export async function removeMediaAsset(id) {
  if (!isFirebaseConfigured) {
    const list = await listMediaAssets();
    const next = list.filter((item) => item.id !== id);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LOCAL_MEDIA_KEY, JSON.stringify(next));
    }
    return;
  }
  const db = getFirebaseDb();
  await deleteDoc(doc(db, MEDIA_COLLECTION, id));
}
