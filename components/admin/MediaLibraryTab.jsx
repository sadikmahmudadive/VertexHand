"use client";

import { useRef, useState } from "react";

function formatBytes(bytes) {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function MediaLibraryTab({
  mediaAssets,
  cloudinaryStatus,
  onUploadFile,
  onDeleteAsset,
  onNotify,
}) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  async function handleFiles(e) {
    const files = [...(e.target.files || [])];
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        await onUploadFile(file);
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function copyUrl(url) {
    try {
      await navigator.clipboard.writeText(url);
      onNotify("Image URL copied to clipboard.", "ok");
    } catch {
      onNotify("Could not copy automatically — copy manually.", "error");
    }
  }

  return (
    <div className="adm-stack">
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Cloudinary Media Library</h2>
            <p>
              Upload logos, favicons, and project screenshots directly to Cloudinary. Every upload is catalogued in Firestore for instant reuse across sections.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className={`adm-badge ${cloudinaryStatus?.configured ? "ok" : "warn"}`}>
              {cloudinaryStatus?.configured
                ? `Cloudinary (${cloudinaryStatus.mode})`
                : "Cloudinary not configured"}
            </span>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleFiles}
            />
            <button
              type="button"
              className="adm-btn primary"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              {uploading ? "Uploading..." : "+ Upload images"}
            </button>
          </div>
        </div>

        {!cloudinaryStatus?.configured && (
          <div className="adm-banner warn">
            <div>
              <strong>Cloudinary environment variables are not set yet.</strong> Add{" "}
              <code>NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME</code>,{" "}
              <code>CLOUDINARY_API_KEY</code>, and{" "}
              <code>CLOUDINARY_API_SECRET</code> (or{" "}
              <code>NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET</code>) to{" "}
              <code>.env.local</code> and restart the dev server.
            </div>
          </div>
        )}

        {mediaAssets.length === 0 ? (
          <div
            style={{
              padding: "42px 20px",
              textAlign: "center",
              border: "1px dashed var(--adm-border-strong)",
              borderRadius: 12,
              color: "var(--adm-muted)",
              fontSize: 14,
            }}
          >
            No Cloudinary assets uploaded yet. Click <strong>+ Upload images</strong> to add your first screenshot or brand asset.
          </div>
        ) : (
          <div className="adm-media-grid">
            {mediaAssets.map((asset) => (
              <div className="adm-media-card" key={asset.id}>
                <div className="adm-media-card-img">
                  <img src={asset.url} alt={asset.name || "Uploaded asset"} />
                </div>
                <div className="adm-media-card-body">
                  <div className="adm-media-name" title={asset.name || asset.publicId}>
                    {asset.name || asset.publicId}
                  </div>
                  <div className="adm-media-meta">
                    {asset.width && asset.height ? `${asset.width}×${asset.height}` : ""}
                    {asset.format ? ` · ${asset.format.toUpperCase()}` : ""}
                    {asset.bytes ? ` · ${formatBytes(asset.bytes)}` : ""}
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                    <button
                      type="button"
                      className="adm-btn sm"
                      style={{ flex: 1 }}
                      onClick={() => copyUrl(asset.url)}
                    >
                      Copy URL
                    </button>
                    <button
                      type="button"
                      className="adm-btn sm danger"
                      onClick={() => onDeleteAsset(asset)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
