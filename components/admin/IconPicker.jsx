"use client";

import { useState } from "react";

export default function IconPicker({
  label = "Icon",
  value,
  presets,
  viewBox = "0 0 24 24",
  onChange,
}) {
  const isPreset = Boolean(presets[value]);
  const [customMode, setCustomMode] = useState(!isPreset && Boolean(value));

  return (
    <div className="adm-field">
      <label>
        <span>{label}</span>
        <button
          type="button"
          className="adm-btn sm"
          onClick={() => setCustomMode((v) => !v)}
        >
          {customMode ? "Use preset icons" : "Custom SVG markup"}
        </button>
      </label>

      {customMode ? (
        <textarea
          className="adm-textarea adm-mono"
          value={isPreset ? presets[value].svg : value || ""}
          placeholder='<path d="M12 3v18" />'
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <div className="adm-icon-grid">
          {Object.entries(presets).map(([key, item]) => (
            <button
              type="button"
              key={key}
              className={`adm-icon-opt${value === key ? " on" : ""}`}
              onClick={() => onChange(key)}
              title={item.label}
            >
              <svg
                viewBox={viewBox}
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: item.svg }}
              />
              <span>{key}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
