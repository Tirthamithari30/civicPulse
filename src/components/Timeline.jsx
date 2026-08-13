import React from "react";
import Badge from "../ui/Badge";
import { useTranslation } from "../contexts/TranslationContext";

const roleIcons = {
  citizen: "👤",
  authority: "🏛️",
  corporator: "🛠️",
  admin: "👑"
};

const statusIcons = {
  submitted: "📤",
  triaged: "🔍",
  assigned: "📋",
  work_in_progress: "⚙️",
  resolved: "✅",
  verified: "✔️",
  closed: "🔒"
};

export default function Timeline({ history }) {
  const { t } = useTranslation();
  if (!history || !history.length) return <div className="muted">{t("noTimelineData")}</div>;

  return (
    <div className="timeline" style={{ position: "relative", paddingLeft: 32 }}>
      {history.map((h, idx) => (
        <div key={idx} className="timeline-item" style={{ position: "relative", paddingBottom: 20 }}>
          {/* Icon and line */}
          <div
            className="timeline-icon"
            style={{
              position: "absolute",
              left: -32,
              top: 0,
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "#fff",
              border: "2px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14
            }}
          >
            {statusIcons[h.to] || "📌"}
          </div>
          {idx < history.length - 1 && (
            <div
              className="timeline-line"
              style={{
                position: "absolute",
                left: -20,
                top: 24,
                width: 2,
                height: "calc(100% - 4px)",
                background: "#e5e7eb"
              }}
            />
          )}

          {/* Content */}
          <div className="timeline-content" style={{ background: "#f9fafb", padding: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}>
            <div className="kv" style={{ justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                <span>{statusIcons[h.to] || "📌"}</span>
                <span>{h.to}</span>
                <Badge tone="blue">{roleIcons[h.byRole]} {h.byRole}</Badge>
              </div>
              <span className="muted" style={{ fontSize: 12 }}>
                {new Date(h.at).toLocaleString()}
              </span>
            </div>
            {h.note ? (
              <div className="muted" style={{ marginTop: 4, fontSize: 13 }}>
                {h.note}
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
