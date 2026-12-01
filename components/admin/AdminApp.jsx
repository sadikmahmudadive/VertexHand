"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import {
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
  getFirebaseAuth,
  isFirebaseConfigured,
} from "@/lib/firebase";
import {
  ensureAdminProfile,
  fetchSiteContent,
  listMediaAssets,
  recordMediaAsset,
  removeMediaAsset,
  saveSiteContent,
} from "@/lib/contentStore";
import { cloneDefaultContent } from "@/lib/defaultContent";
import {
  AboutEditor,
  FaqEditor,
  FinaleEditor,
  FooterEditor,
  HeroEditor,
  MetaEditor,
  NavEditor,
  OverviewEditor,
  ProcessEditor,
  ServicesEditor,
  StackEditor,
  StatementEditor,
  ThemeEditor,
} from "./SectionEditors";
import ProjectsEditor from "./ProjectsEditor";
import MediaLibraryTab from "./MediaLibraryTab";
import AccountTab from "./AccountTab";

const LOCAL_SESSION_KEY = "vertexhand_local_admin_session";

const NAV_GROUPS = [
  {
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview" },
      { id: "meta", label: "SEO & Brand" },
      { id: "theme", label: "Theme & 3D Scene" },
      { id: "media", label: "Media Library" },
    ],
  },
  {
    label: "Page Sections",
    items: [
      { id: "nav", label: "Navigation Bar" },
      { id: "hero", label: "Hero" },
      { id: "process", label: "Process (3D)", sectionKey: "process" },
      { id: "about", label: "About", sectionKey: "about" },
      { id: "services", label: "Services", sectionKey: "services" },
      { id: "projects", label: "Projects", sectionKey: "projects" },
      { id: "stack", label: "Technology Stack", sectionKey: "stack" },
      { id: "statement", label: "Statement", sectionKey: "statement" },
      { id: "faq", label: "FAQ", sectionKey: "faq" },
      { id: "finale", label: "Contact / Finale", sectionKey: "finale" },
      { id: "footer", label: "Footer" },
    ],
  },
  {
    label: "System",
    items: [{ id: "account", label: "Account & Setup" }],
  },
];

function formatAuthError(err) {
  const code = err?.code || "";
  if (code === "auth/operation-not-allowed") {
    return "Email/Password sign-in is disabled in Firebase Console. Enable it under Authentication → Sign-in method.";
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
    return "Invalid email or password.";
  }
  if (code === "auth/too-many-requests") {
    return "Too many failed attempts. Please wait a moment and try again.";
  }
  if (code === "auth/network-request-failed") {
    return "Network error while contacting Firebase Auth.";
  }
  return err?.message || "Authentication failed.";
}

export default function AdminApp() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState(null);

  const [email, setEmail] = useState(DEFAULT_ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const [savedContent, setSavedContent] = useState(() => cloneDefaultContent());
  const [draft, setDraft] = useState(() => cloneDefaultContent());
  const [dirty, setDirty] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [contentSource, setContentSource] = useState("default");

  const [mediaAssets, setMediaAssets] = useState([]);
  const [cloudinaryStatus, setCloudinaryStatus] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = "ok") => {
    setToast({ message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Listen to Firebase Auth state (or local preview session when Firebase env vars aren't configured)
  useEffect(() => {
    if (!isFirebaseConfigured) {
      try {
        const stored = window.sessionStorage.getItem(LOCAL_SESSION_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch {
        // ignore
      }
      setAuthReady(true);
      return;
    }

    const auth = getFirebaseAuth();
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        setUser({ uid: fbUser.uid, email: fbUser.email || DEFAULT_ADMIN_EMAIL });
        ensureAdminProfile(fbUser);
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Load Firestore content, Media Library, and Cloudinary status once signed in
  const loadWorkspace = useCallback(async () => {
    setLoadingData(true);
    try {
      const [contentRes, mediaRes, cloudRes] = await Promise.allSettled([
        fetchSiteContent(),
        listMediaAssets(),
        fetch("/api/cloudinary/upload").then((r) => r.json()),
      ]);

      if (contentRes.status === "fulfilled") {
        setSavedContent(contentRes.value.content);
        setDraft(contentRes.value.content);
        setContentSource(contentRes.value.source);
        setDirty(false);
      }
      if (mediaRes.status === "fulfilled") {
        setMediaAssets(mediaRes.value);
      }
      if (cloudRes.status === "fulfilled") {
        setCloudinaryStatus(cloudRes.value);
      }
    } catch (err) {
      notify(err?.message || "Failed to load site data.", "error");
    } finally {
      setLoadingData(false);
    }
  }, [notify]);

  useEffect(() => {
    if (user) {
      loadWorkspace();
    }
  }, [user, loadWorkspace]);

  const handleSave = useCallback(
    async (overrideContent) => {
      const target = overrideContent || draft;
      setSaving(true);
      try {
        const res = await saveSiteContent(target, user?.email || DEFAULT_ADMIN_EMAIL);
        setSavedContent(res.content);
        setDraft(res.content);
        setDirty(false);
        setContentSource(res.savedTo);
        notify(
          res.savedTo === "firestore"
            ? "Saved and published live to Firestore."
            : "Saved locally (connect Firebase in .env.local to publish to Firestore).",
          "ok",
        );
      } catch (err) {
        notify(err?.message || "Failed to save changes. Check Firestore security rules.", "error");
      } finally {
        setSaving(false);
      }
    },
    [draft, user?.email, notify],
  );

  // Ctrl+S / Cmd+S shortcut to save
  useEffect(() => {
    if (!user) return;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving) handleSave();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [user, saving, handleSave]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError("");
    setAuthBusy(true);

    const normalizedEmail = email.trim().toLowerCase();

    try {
      if (!isFirebaseConfigured) {
        if (
          normalizedEmail === DEFAULT_ADMIN_EMAIL &&
          password === DEFAULT_ADMIN_PASSWORD
        ) {
          const localUser = { uid: "local-admin", email: DEFAULT_ADMIN_EMAIL };
          window.sessionStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localUser));
          setUser(localUser);
        } else {
          setAuthError("Invalid credentials. Default admin is admin@mail.com / 123456789.");
        }
        return;
      }

      const auth = getFirebaseAuth();
      try {
        const cred = await signInWithEmailAndPassword(auth, normalizedEmail, password);
        await ensureAdminProfile(cred.user);
      } catch (signInErr) {
        // First-time bootstrap: if signing in with the default admin credentials and
        // the account hasn't been created in Firebase Auth yet, provision it automatically.
        const isDefaultCreds =
          normalizedEmail === DEFAULT_ADMIN_EMAIL &&
          password === DEFAULT_ADMIN_PASSWORD;
        const mightNotExist =
          signInErr?.code === "auth/user-not-found" ||
          signInErr?.code === "auth/invalid-credential";

        if (isDefaultCreds && mightNotExist) {
          try {
            const created = await createUserWithEmailAndPassword(
              auth,
              DEFAULT_ADMIN_EMAIL,
              DEFAULT_ADMIN_PASSWORD,
            );
            await ensureAdminProfile(created.user);
            notify("Default admin account provisioned in Firebase Auth.", "ok");
          } catch (createErr) {
            if (createErr?.code === "auth/email-already-in-use") {
              setAuthError("Invalid password for admin@mail.com.");
            } else {
              setAuthError(formatAuthError(createErr));
            }
          }
        } else {
          setAuthError(formatAuthError(signInErr));
        }
      }
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (isFirebaseConfigured) {
      const auth = getFirebaseAuth();
      await signOut(auth);
    } else {
      window.sessionStorage.removeItem(LOCAL_SESSION_KEY);
      setUser(null);
    }
    setPassword("");
  }

  async function getAuthHeaders() {
    if (!isFirebaseConfigured) return {};
    const auth = getFirebaseAuth();
    const token = await auth?.currentUser?.getIdToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async function handleUploadFile(file) {
    try {
      const headers = await getAuthHeaders();
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("/api/cloudinary/upload", {
        method: "POST",
        headers,
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data?.error || "Cloudinary upload failed.", "error");
        return null;
      }

      const saved = await recordMediaAsset({
        ...data,
        uploadedBy: user?.email || DEFAULT_ADMIN_EMAIL,
      });
      setMediaAssets((prev) => [saved, ...prev.filter((a) => a.id !== saved.id)]);
      notify(`Uploaded ${file.name} to Cloudinary.`, "ok");
      return saved;
    } catch (err) {
      notify(err?.message || "Upload failed.", "error");
      return null;
    }
  }

  async function handleDeleteAsset(asset) {
    if (!window.confirm(`Delete "${asset.name || asset.publicId}" from Media Library and Cloudinary?`)) {
      return;
    }
    try {
      if (asset.publicId) {
        const headers = {
          "Content-Type": "application/json",
          ...(await getAuthHeaders()),
        };
        await fetch("/api/cloudinary/delete", {
          method: "POST",
          headers,
          body: JSON.stringify({ publicId: asset.publicId }),
        });
      }
      await removeMediaAsset(asset.id);
      setMediaAssets((prev) => prev.filter((a) => a.id !== asset.id));
      notify("Media asset deleted.", "ok");
    } catch (err) {
      notify(err?.message || "Failed to delete asset.", "error");
    }
  }

  function updateSection(sectionKey, nextValue) {
    setDraft((prev) => ({ ...prev, [sectionKey]: nextValue }));
    setDirty(true);
  }

  function discardChanges() {
    setDraft(savedContent);
    setDirty(false);
    notify("Reverted unsaved changes.", "ok");
  }

  if (!authReady) {
    return (
      <div className="adm-auth-wrap">
        <div className="adm-auth-card" style={{ textAlign: "center" }}>
          <p style={{ color: "var(--adm-muted)", fontSize: 14 }}>Checking Firebase Auth session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <div className="adm-auth-brand">
            <img src="/assets/vertexhand-dark.png" alt="" width="34" height="34" />
            <span>VertexHand Admin</span>
          </div>
          <h1>Sign in to manage site</h1>
          <p className="adm-auth-sub">
            Edit every section, project, theme color, and Cloudinary asset in real time.
          </p>

          {!isFirebaseConfigured && (
            <div className="adm-banner warn" style={{ marginTop: 18, marginBottom: 0 }}>
              <div>
                <strong>Local Preview Mode:</strong> Firebase env vars are not configured yet. Add them to <code>.env.local</code> to connect Firebase Auth &amp; Firestore.
              </div>
            </div>
          )}

          {authError && (
            <div className="adm-banner danger" style={{ marginTop: 16, marginBottom: 0 }}>
              {authError}
            </div>
          )}

          <form className="adm-auth-form" onSubmit={handleLogin}>
            <div className="adm-field">
              <label htmlFor="adm-email">Admin Email</label>
              <input
                id="adm-email"
                type="email"
                className="adm-input"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="adm-field">
              <label htmlFor="adm-pass">
                <span>Password</span>
                <button
                  type="button"
                  className="adm-btn sm"
                  onClick={() => setShowPwd((v) => !v)}
                >
                  {showPwd ? "Hide" : "Show"}
                </button>
              </label>
              <input
                id="adm-pass"
                type={showPwd ? "text" : "password"}
                className="adm-input"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="adm-btn primary"
              style={{ width: "100%", padding: "12px 16px", fontSize: 14 }}
              disabled={authBusy}
            >
              {authBusy ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="adm-auth-hint">
            Default credentials: <code>admin@mail.com</code> / <code>123456789</code>
            <br />
            Change your password anytime inside <strong>Account &amp; Setup</strong> after signing in.
          </div>
        </div>
      </div>
    );
  }

  const activeNavItem = NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeTab);

  return (
    <div className="adm-shell">
      <div
        className={`adm-backdrop-mobile${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      <aside className={`adm-sidebar${menuOpen ? " open" : ""}`}>
        <div className="adm-side-head">
          <a href="/" className="adm-side-brand" target="_blank" rel="noopener noreferrer">
            <img src={draft.meta?.logoDark || "/assets/vertexhand-dark.png"} alt="" />
            <strong>{draft.meta?.brandName || "VertexHand"}</strong>
          </a>
          <span className="adm-badge accent">CMS</span>
        </div>

        {NAV_GROUPS.map((group) => (
          <div className="adm-nav-group" key={group.label}>
            <div className="adm-nav-label">{group.label}</div>
            {group.items.map((item) => {
              const hidden =
                item.sectionKey && draft[item.sectionKey]?.visible === false;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`adm-nav-btn${activeTab === item.id ? " on" : ""}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMenuOpen(false);
                  }}
                >
                  <span>{item.label}</span>
                  {item.sectionKey && (
                    <span
                      className={`adm-nav-dot${hidden ? " off" : ""}`}
                      title={hidden ? "Hidden on site" : "Visible on site"}
                    />
                  )}
                </button>
              );
            })}
          </div>
        ))}

        <div className="adm-side-foot">
          <div className="adm-user-pill" title={user.email}>
            {user.email}
          </div>
          <button type="button" className="adm-btn sm" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <div className="adm-top-left">
            <button
              type="button"
              className="adm-menu-btn"
              aria-label="Open menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              ☰
            </button>
            <h1 className="adm-top-title">{activeNavItem?.label || "Admin"}</h1>
            {dirty && <span className="adm-badge warn">Unsaved changes</span>}
          </div>

          <div className="adm-top-actions">
            <a
              className="adm-btn sm"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Site ↗
            </a>
            {dirty && (
              <button type="button" className="adm-btn sm" onClick={discardChanges}>
                Discard
              </button>
            )}
            <button
              type="button"
              className="adm-btn primary"
              disabled={saving || loadingData}
              onClick={() => handleSave()}
            >
              {saving ? "Publishing..." : "Save & Publish"}
            </button>
          </div>
        </header>

        <div className="adm-content">
          {!isFirebaseConfigured && (
            <div className="adm-banner warn">
              <div>
                <strong>Running in Local Preview Mode.</strong> Edits save to your browser&apos;s{" "}
                <code>localStorage</code> until you add your Firebase credentials to{" "}
                <code>.env.local</code>.
              </div>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setActiveTab("account")}
              >
                Setup guide
              </button>
            </div>
          )}

          {loadingData ? (
            <div className="adm-card">Loading live site content from Firestore...</div>
          ) : (
            <>
              {activeTab === "overview" && (
                <OverviewEditor
                  content={draft}
                  source={contentSource}
                  cloudinaryStatus={cloudinaryStatus}
                  mediaCount={mediaAssets.length}
                  onNavigate={setActiveTab}
                  onSaveNow={handleSave}
                  saving={saving}
                />
              )}
              {activeTab === "meta" && (
                <MetaEditor
                  data={draft.meta}
                  onChange={(v) => updateSection("meta", v)}
                  onUploadFile={handleUploadFile}
                  mediaAssets={mediaAssets}
                />
              )}
              {activeTab === "theme" && (
                <ThemeEditor
                  data={draft.theme}
                  onChange={(v) => updateSection("theme", v)}
                />
              )}
              {activeTab === "nav" && (
                <NavEditor
                  data={draft.nav}
                  onChange={(v) => updateSection("nav", v)}
                />
              )}
              {activeTab === "hero" && (
                <HeroEditor
                  data={draft.hero}
                  onChange={(v) => updateSection("hero", v)}
                />
              )}
              {activeTab === "process" && (
                <ProcessEditor
                  data={draft.process}
                  onChange={(v) => updateSection("process", v)}
                />
              )}
              {activeTab === "about" && (
                <AboutEditor
                  data={draft.about}
                  onChange={(v) => updateSection("about", v)}
                />
              )}
              {activeTab === "services" && (
                <ServicesEditor
                  data={draft.services}
                  onChange={(v) => updateSection("services", v)}
                />
              )}
              {activeTab === "projects" && (
                <ProjectsEditor
                  data={draft.projects}
                  onChange={(v) => updateSection("projects", v)}
                  onUploadFile={handleUploadFile}
                  mediaAssets={mediaAssets}
                />
              )}
              {activeTab === "stack" && (
                <StackEditor
                  data={draft.stack}
                  onChange={(v) => updateSection("stack", v)}
                />
              )}
              {activeTab === "statement" && (
                <StatementEditor
                  data={draft.statement}
                  onChange={(v) => updateSection("statement", v)}
                />
              )}
              {activeTab === "faq" && (
                <FaqEditor
                  data={draft.faq}
                  onChange={(v) => updateSection("faq", v)}
                />
              )}
              {activeTab === "finale" && (
                <FinaleEditor
                  data={draft.finale}
                  onChange={(v) => updateSection("finale", v)}
                />
              )}
              {activeTab === "footer" && (
                <FooterEditor
                  data={draft.footer}
                  onChange={(v) => updateSection("footer", v)}
                />
              )}
              {activeTab === "media" && (
                <MediaLibraryTab
                  mediaAssets={mediaAssets}
                  cloudinaryStatus={cloudinaryStatus}
                  onUploadFile={handleUploadFile}
                  onDeleteAsset={handleDeleteAsset}
                  onNotify={notify}
                />
              )}
              {activeTab === "account" && (
                <AccountTab
                  user={user}
                  content={draft}
                  onReplaceContent={(next) => {
                    setDraft(next);
                    setDirty(true);
                  }}
                  onSaveNow={handleSave}
                  cloudinaryStatus={cloudinaryStatus}
                  onNotify={notify}
                />
              )}
            </>
          )}
        </div>
      </div>

      {toast && (
        <div className={`adm-toast ${toast.type}`} role="status">
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
