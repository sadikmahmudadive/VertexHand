"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  ThemeEditor,
} from "./SectionEditors";
import ProjectsEditor from "./ProjectsEditor";
import MediaLibraryTab from "./MediaLibraryTab";
import AccountTab from "./AccountTab";
import { AdminAuthSkeleton, AdminContentSkeleton } from "./AdminSkeleton";
import {
  CustomersEditor,
  IndustriesEditor,
  LabsEditor,
  SpotlightEditor,
  SuiteEditor,
} from "./NewSectionEditors";

const LOCAL_SESSION_KEY = "vertexhand_local_admin_session";

const HUBS = [
  {
    id: "dashboard",
    label: "Dashboard",
    subtitle: "Live pulse across website sections, products, client logos, and cloud storage.",
    icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    tabs: [{ id: "overview", label: "Overview" }],
  },
  {
    id: "landing",
    label: "Landing Page",
    subtitle: "Edit hero messaging, spotlight cards, brand gold suite, client marquee, values, and process.",
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="9" x2="9" y2="20"/>',
    tabs: [
      { id: "hero", label: "Hero" },
      { id: "spotlight", label: "Spotlight", sectionKey: "spotlight" },
      { id: "suite", label: "Suite Band", sectionKey: "suite" },
      { id: "customers", label: "Customers", sectionKey: "customers" },
      { id: "about", label: "Core Values", sectionKey: "about" },
      { id: "process", label: "Process", sectionKey: "process" },
    ],
  },
  {
    id: "catalog",
    label: "Catalog & Work",
    subtitle: "Manage products, case studies, capabilities, industries, and engineering technologies.",
    icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    tabs: [
      { id: "projects", label: "Products & Work", sectionKey: "projects" },
      { id: "services", label: "Capabilities", sectionKey: "services" },
      { id: "industries", label: "Industries", sectionKey: "industries" },
      { id: "stack", label: "Tech Stack", sectionKey: "stack" },
    ],
  },
  {
    id: "content",
    label: "Labs & Navigation",
    subtitle: "Manage VertexHand Labs insights, FAQ answers, closing CTA, navbar, and footer columns.",
    icon: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>',
    tabs: [
      { id: "labs", label: "Labs & Insights", sectionKey: "labs" },
      { id: "faq", label: "FAQ", sectionKey: "faq" },
      { id: "finale", label: "Closing CTA", sectionKey: "finale" },
      { id: "nav", label: "Navbar" },
      { id: "footer", label: "Footer" },
    ],
  },
  {
    id: "brand",
    label: "Brand & Media",
    subtitle: "Configure brand colors, scroll animations, SEO metadata, and Cloudinary assets.",
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    tabs: [
      { id: "theme", label: "Brand Theme" },
      { id: "meta", label: "SEO & Brand" },
      { id: "media", label: "Media Library" },
    ],
  },
  {
    id: "system",
    label: "System",
    subtitle: "Manage Firebase Auth password, JSON backups, and factory defaults.",
    icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    tabs: [{ id: "account", label: "Account & Backup" }],
  },
];

const ALL_TABS = HUBS.flatMap((hub) =>
  hub.tabs.map((tab) => ({ ...tab, hubId: hub.id, hubLabel: hub.label })),
);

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
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef(null);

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

  // Listen to Firebase Auth state (or local preview session)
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
    if (user) loadWorkspace();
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

  // Ctrl+S to save, Ctrl+K to jump-search sections
  useEffect(() => {
    if (!user) return;
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving) handleSave();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [user, saving, handleSave]);

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError("");
    setAuthBusy(true);

    const cleanEmail = email.trim().toLowerCase();

    if (!isFirebaseConfigured) {
      if (cleanEmail === DEFAULT_ADMIN_EMAIL && password === DEFAULT_ADMIN_PASSWORD) {
        const localUser = { uid: "local-admin", email: cleanEmail };
        window.sessionStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(localUser));
        setUser(localUser);
      } else {
        setAuthError(
          `Local preview credentials are ${DEFAULT_ADMIN_EMAIL} / ${DEFAULT_ADMIN_PASSWORD}.`,
        );
      }
      setAuthBusy(false);
      return;
    }

    const auth = getFirebaseAuth();
    try {
      await signInWithEmailAndPassword(auth, cleanEmail, password);
    } catch (err) {
      const code = err?.code || "";
      const isDefaultCreds =
        cleanEmail === DEFAULT_ADMIN_EMAIL && password === DEFAULT_ADMIN_PASSWORD;
      const canBootstrap =
        code === "auth/user-not-found" || code === "auth/invalid-credential";

      if (isDefaultCreds && canBootstrap) {
        try {
          const created = await createUserWithEmailAndPassword(auth, cleanEmail, password);
          await ensureAdminProfile(created.user);
          notify("Provisioned default admin account in Firebase Auth.", "ok");
        } catch (createErr) {
          setAuthError(
            createErr?.code === "auth/email-already-in-use"
              ? "Invalid password for admin@mail.com."
              : formatAuthError(createErr),
          );
        }
      } else {
        setAuthError(formatAuthError(err));
      }
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    if (!isFirebaseConfigured) {
      window.sessionStorage.removeItem(LOCAL_SESSION_KEY);
      setUser(null);
      return;
    }
    const auth = getFirebaseAuth();
    if (auth) await signOut(auth);
  }

  async function getAuthHeaders() {
    if (!isFirebaseConfigured) return {};
    const auth = getFirebaseAuth();
    const token = await auth?.currentUser?.getIdToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async function handleUploadFile(file) {
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/cloudinary/upload", {
        method: "POST",
        headers: await getAuthHeaders(),
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Cloudinary upload failed.", "error");
        return null;
      }
      const saved = await recordMediaAsset({
        url: data.url,
        publicId: data.publicId,
        name: file.name,
        format: data.format,
        width: data.width,
        height: data.height,
        bytes: data.bytes,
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

  const activeHub = useMemo(
    () => HUBS.find((h) => h.tabs.some((t) => t.id === activeTab)) || HUBS[0],
    [activeTab],
  );
  const activeTabMeta = useMemo(
    () => activeHub.tabs.find((t) => t.id === activeTab) || activeHub.tabs[0],
    [activeHub, activeTab],
  );

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return ALL_TABS.slice(0, 7);
    return ALL_TABS.filter(
      (t) => t.label.toLowerCase().includes(q) || t.hubLabel.toLowerCase().includes(q),
    ).slice(0, 8);
  }, [searchQuery]);

  if (!authReady) {
    return <AdminAuthSkeleton />;
  }

  if (!user) {
    return (
      <div className="adm-auth-wrap">
        <div className="adm-auth-card">
          <div className="adm-auth-brand">
            <div className="adm-auth-logo-box">
              <img src="/assets/vertexhand-white.png" alt="" width="24" height="24" />
            </div>
            <span>VertexHand CMS</span>
          </div>
          <h1>Welcome back</h1>
          <p className="adm-auth-sub">
            Sign in to manage sections, client logos, products, brand colors, and Cloudinary media.
          </p>

          {!isFirebaseConfigured && (
            <div className="adm-banner warn" style={{ marginTop: 18, marginBottom: 0 }}>
              <div>
                <strong>Local Preview Mode:</strong> Firebase env vars are not configured yet.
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
              {authBusy ? "Signing in..." : "Sign in to CMS"}
            </button>
          </form>

          <div className="adm-auth-hint">
            Default credentials: <code>admin@mail.com</code> / <code>123456789</code>
            <br />
            Change your password anytime inside <strong>System → Account &amp; Backup</strong>.
          </div>
        </div>
      </div>
    );
  }

  const brandName = draft.meta?.brandName || "VertexHand";
  const userInitial = (user.email || "A").slice(0, 1).toUpperCase();

  return (
    <div className="adm-shell">
      <div
        className={`adm-backdrop-mobile${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Slim Vertical Tactile Icon Rail */}
      <aside className={`adm-rail${menuOpen ? " open" : ""}`} aria-label="Workspace hubs">
        <a
          href="/"
          className="adm-rail-brand"
          target="_blank"
          rel="noopener noreferrer"
          title={`Open live ${brandName} site`}
        >
          <img
            src={draft.meta?.logoLight || "/assets/vertexhand-white.png"}
            alt={brandName}
          />
        </a>

        <nav className="adm-rail-nav">
          {HUBS.map((hub) => {
            const isOn = activeHub.id === hub.id;
            return (
              <button
                key={hub.id}
                type="button"
                className={`adm-rail-btn${isOn ? " on" : ""}`}
                aria-label={hub.label}
                aria-current={isOn ? "page" : undefined}
                onClick={() => {
                  setActiveTab(hub.tabs[0].id);
                  setMenuOpen(false);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: hub.icon }}
                />
                <span className="adm-rail-tip">{hub.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="adm-rail-foot">
          <button
            type="button"
            className="adm-rail-btn"
            aria-label="Sign out"
            onClick={handleLogout}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="adm-rail-tip">Sign out</span>
          </button>
          <div className="adm-avatar-pill" title={user.email}>
            {userInitial}
          </div>
        </div>
      </aside>

      <div className="adm-main">
        {/* Top Bar with Breadcrumb, Floating Pill Sub-Tabs, Search & Global Actions */}
        <header className="adm-topbar">
          <div className="adm-top-left">
            <button
              type="button"
              className="adm-menu-btn"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              ☰
            </button>

            <div className="adm-breadcrumb">
              <span>{brandName}</span>
              <span>›</span>
              <strong>{activeHub.label}</strong>
            </div>

            {activeHub.tabs.length > 1 && (
              <div className="adm-pill-tabs" role="tablist" aria-label={`${activeHub.label} sections`}>
                {activeHub.tabs.map((tab) => {
                  const isHidden =
                    tab.sectionKey && draft[tab.sectionKey]?.visible === false;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      className={`adm-pill-tab${activeTab === tab.id ? " on" : ""}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <span>{tab.label}</span>
                      {isHidden && <span className="adm-tab-dot" title="Hidden on site" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="adm-top-right">
            <div
              className="adm-search-wrap"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setSearchOpen(false);
              }}
            >
              <label className="adm-search-pill">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  ref={searchInputRef}
                  value={searchQuery}
                  placeholder="Jump to section..."
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                />
                <kbd>Ctrl K</kbd>
              </label>

              {searchOpen && (
                <div className="adm-search-menu" role="listbox">
                  {searchMatches.length === 0 ? (
                    <div style={{ padding: "8px 11px", fontSize: 12.5, color: "var(--adm-muted)" }}>
                      No matching section
                    </div>
                  ) : (
                    searchMatches.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="adm-search-item"
                        onMouseDown={() => {
                          setActiveTab(item.id);
                          setSearchQuery("");
                          setSearchOpen(false);
                        }}
                      >
                        <strong>{item.label}</strong>
                        <span>{item.hubLabel}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <a
              className="adm-store-pill"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="adm-live-dot" aria-hidden="true" />
              <span>Site:</span>
              <strong>{brandName}</strong>
            </a>

            <button
              type="button"
              className="adm-btn primary"
              disabled={saving || loadingData}
              onClick={() => handleSave()}
            >
              {saving ? "Publishing..." : dirty ? "+ Publish changes" : "Save & Publish"}
            </button>
          </div>
        </header>

        <div className="adm-content">
          {/* Editorial Page Title Row */}
          <div className="adm-page-head">
            <div>
              <h1 className="adm-page-title">
                {activeTab === "overview" ? "Dashboard" : activeTabMeta.label}
              </h1>
              <p className="adm-page-sub">{activeHub.subtitle}</p>
              <div className={`adm-info-pill${!isFirebaseConfigured || dirty ? " warn" : ""}`}>
                <span>ⓘ</span>
                <span>
                  {dirty
                    ? "Unsaved edits in draft — press Ctrl+S or click Publish changes"
                    : isFirebaseConfigured
                      ? `Live Firestore synced (${contentSource}) · Cloudinary ${
                          cloudinaryStatus?.configured ? "connected" : "pending"
                        }`
                      : "Local Preview Mode — connect Firebase in .env.local to sync live"}
                </span>
              </div>
            </div>

            <div className="adm-page-actions">
              <a
                className="adm-btn"
                href="/"
                target="_blank"
                rel="noopener noreferrer"
              >
                View live site ↗
              </a>
              {dirty && (
                <button type="button" className="adm-btn" onClick={discardChanges}>
                  Discard edits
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
          </div>

          {loadingData ? (
            <AdminContentSkeleton />
          ) : (
            <>
              {activeTab === "overview" && (
                <OverviewEditor
                  content={draft}
                  source={contentSource}
                  dirty={dirty}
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
              {activeTab === "spotlight" && (
                <SpotlightEditor
                  data={draft.spotlight}
                  onChange={(v) => updateSection("spotlight", v)}
                />
              )}
              {activeTab === "suite" && (
                <SuiteEditor
                  data={draft.suite}
                  onChange={(v) => updateSection("suite", v)}
                />
              )}
              {activeTab === "customers" && (
                <CustomersEditor
                  data={draft.customers}
                  projects={draft.projects?.items || []}
                  onChange={(v) => updateSection("customers", v)}
                  onUploadFile={handleUploadFile}
                  mediaAssets={mediaAssets}
                />
              )}
              {activeTab === "process" && (
                <ProcessEditor
                  data={draft.process}
                  statement={draft.statement}
                  onChange={(v) => updateSection("process", v)}
                  onStatementChange={(v) => updateSection("statement", v)}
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
              {activeTab === "industries" && (
                <IndustriesEditor
                  data={draft.industries}
                  onChange={(v) => updateSection("industries", v)}
                />
              )}
              {activeTab === "labs" && (
                <LabsEditor
                  data={draft.labs}
                  onChange={(v) => updateSection("labs", v)}
                />
              )}
              {activeTab === "stack" && (
                <StackEditor
                  data={draft.stack}
                  onChange={(v) => updateSection("stack", v)}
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
          <span>{toast.type === "error" ? "⚠" : "✓"}</span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
