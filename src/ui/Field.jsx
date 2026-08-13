import React from "react";

export default function Field({ label, children, className = "", style = {}, helper }) {
  return (
    <div className="field" style={{ marginBottom: 16, ...style }}>
      {label && (
        <label className="field-label" style={{ display: "block", marginBottom: 6, fontWeight: 500, color: "#374151" }}>
          {label}
        </label>
      )}
      <div className="field-input-wrapper" style={{ position: "relative" }}>
        {children}
      </div>
      {helper && (
        <div className="field-helper" style={{ marginTop: 4, fontSize: 12, color: "#6b7280" }}>
          {helper}
        </div>
      )}
    </div>
  );
}
