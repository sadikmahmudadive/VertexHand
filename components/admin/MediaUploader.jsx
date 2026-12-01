"use client";

import { useRef, useState } from "react";

export default function MediaUploader({
  label,
  value,
  onChange,
  onUploadFile,
  mediaAssets = [],
  contain = false,
  placeholder = "https://res.cloudinary.com/... or /assets/...",
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file || !onUploadFile) return;
    setUploading(true);
    try {
      const asset = await onUploadFile(file);
      if (asset?.url) onChange(asset.url);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="adm-field">
      {label && <label>{label}</label>}
      <div className="adm-media-box">
        <div className={`adm-media-thumb${contain ? " contain" : ""}`}>
          {value ? <img src={value} alt={label || "Preview"} /> : <span>No image</span>}
        </div>
        <div className="adm-media-controls">
          <input
            type="text"
            className="adm-input adm-mono"
            value={value || ""}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="adm-media-btns">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={handleFile}
            />
            <button
              type="button"
              className="adm-btn sm accent"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? "Uploading to Cloudinary..." : "Upload to Cloudinary"}
            </button>
            <button
              type="button"
              className="adm-btn sm"
              onClick={() => setPickerOpen(true)}
            >
              Media library ({mediaAssets.length})
            </button>
            {value && (
              <button
                type="button"
                className="adm-btn sm danger"
                onClick={() => onChange("")}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {pickerOpen && (
        <div
          className="adm-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPickerOpen(false);
          }}
        >
          <div className="adm-modal">
            <div className="adm-modal-head">
              <strong>Choose from Cloudinary Media Library</strong>
              <button
                type="button"
                className="adm-btn sm"
                onClick={() => setPickerOpen(false)}
              >
                Close
              </button>
            </div>
            <div className="adm-modal-body">
              {mediaAssets.length === 0 ? (
                <p style={{ color: "var(--adm-muted)", fontSize: 13.5 }}>
                  No uploaded Cloudinary images yet. Upload an image using the button above or in the Media Library tab.
                </p>
              ) : (
                <div className="adm-media-grid">
                  {mediaAssets.map((asset) => (
                    <div className="adm-media-card" key={asset.id || asset.url}>
                      <div className="adm-media-card-img">
                        <img src={asset.url} alt={asset.name || "Asset"} />
                      </div>
                      <div className="adm-media-card-body">
                        <span className="adm-media-name">{asset.name || asset.publicId}</span>
                        <button
                          type="button"
                          className="adm-btn sm primary"
                          onClick={() => {
                            onChange(asset.url);
                            setPickerOpen(false);
                          }}
                        >
                          Use image
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
