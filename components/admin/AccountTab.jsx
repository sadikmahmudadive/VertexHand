"use client";

import { useRef, useState } from "react";
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
} from "firebase/auth";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import { cloneDefaultContent, mergeSiteContent } from "@/lib/defaultContent";

export default function AccountTab({
  user,
  content,
  onReplaceContent,
  onSaveNow,
  cloudinaryStatus,
  onNotify,
}) {
  const importRef = useRef(null);
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [updatingPwd, setUpdatingPwd] = useState(false);

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (!isFirebaseConfigured) {
      onNotify("Connect Firebase in .env.local to manage Firebase Auth passwords.", "error");
      return;
    }
    if (newPwd.length < 6) {
      onNotify("New password must be at least 6 characters.", "error");
      return;
    }
    if (newPwd !== confirmPwd) {
      onNotify("New password and confirmation do not match.", "error");
      return;
    }

    const auth = getFirebaseAuth();
    const fbUser = auth?.currentUser;
    if (!fbUser || !fbUser.email) {
      onNotify("No active Firebase Auth session found.", "error");
      return;
    }

    setUpdatingPwd(true);
    try {
      const cred = EmailAuthProvider.credential(fbUser.email, currentPwd);
      await reauthenticateWithCredential(fbUser, cred);
      await updatePassword(fbUser, newPwd);
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      onNotify("Firebase Auth password updated successfully.", "ok");
    } catch (err) {
      onNotify(err?.message || "Failed to update password.", "error");
    } finally {
      setUpdatingPwd(false);
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vertexhand-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("Exported site content JSON backup.", "ok");
  }

  async function importJson(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const merged = mergeSiteContent(parsed);
      onReplaceContent(merged);
      onNotify("Imported JSON into editor. Click Save & Publish to push to Firestore.", "ok");
    } catch {
      onNotify("Invalid JSON file.", "error");
    } finally {
      e.target.value = "";
    }
  }

  async function resetDefaults() {
    if (!window.confirm("Reset all sections back to VertexHand factory defaults? You can still review before saving, or publish immediately.")) {
      return;
    }
    const fresh = cloneDefaultContent();
    onReplaceContent(fresh);
    await onSaveNow(fresh);
  }

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Admin Account &amp; Password</h2>
            <p>
              Signed in as <strong>{user?.email || "admin@mail.com"}</strong> via{" "}
              {isFirebaseConfigured ? "Firebase Authentication" : "Local Preview Auth"}.
            </p>
          </div>
          <span className={`adm-badge ${isFirebaseConfigured ? "ok" : "warn"}`}>
            {isFirebaseConfigured ? "Firebase Auth Active" : "Local Preview Mode"}
          </span>
        </div>

        <form className="adm-stack" onSubmit={handlePasswordChange}>
          <div className="adm-grid-3">
            <div className="adm-field">
              <label>Current Password</label>
              <input
                type="password"
                className="adm-input"
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                required
              />
            </div>
            <div className="adm-field">
              <label>New Password</label>
              <input
                type="password"
                className="adm-input"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="adm-field">
              <label>Confirm New Password</label>
              <input
                type="password"
                className="adm-input"
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                required
                minLength={6}
              />
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="adm-btn primary"
              disabled={updatingPwd || !isFirebaseConfigured}
            >
              {updatingPwd ? "Updating..." : "Update Firebase Password"}
            </button>
          </div>
        </form>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Backup, Restore &amp; Seed Defaults</h2>
            <p>Export a JSON snapshot of every section, restore from backup, or reset Firestore to defaults.</p>
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <button type="button" className="adm-btn" onClick={exportJson}>
            Export JSON backup
          </button>
          <input ref={importRef} type="file" accept="application/json" hidden onChange={importJson} />
          <button
            type="button"
            className="adm-btn"
            onClick={() => importRef.current?.click()}
          >
            Import JSON backup
          </button>
          <button type="button" className="adm-btn danger" onClick={resetDefaults}>
            Reset &amp; Seed Factory Defaults
          </button>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Environment Setup (.env.local / Vercel)</h2>
            <p>Configure these variables in <code>.env.local</code> locally and in your Vercel Project Settings for production.</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span className={`adm-badge ${isFirebaseConfigured ? "ok" : "warn"}`}>
              Firestore: {isFirebaseConfigured ? "Connected" : "Pending"}
            </span>
            <span className={`adm-badge ${cloudinaryStatus?.configured ? "ok" : "warn"}`}>
              Cloudinary: {cloudinaryStatus?.configured ? cloudinaryStatus.mode : "Pending"}
            </span>
          </div>
        </div>

        <pre className="adm-code-block">{`NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abcdef

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLOUDINARY_UPLOAD_FOLDER=vertexhand`}</pre>
      </div>
    </div>
  );
}
