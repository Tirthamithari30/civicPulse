import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import Timeline from "../components/Timeline";
import { apiFetch } from "../api/client";
import { useTranslation } from "../contexts/TranslationContext";

function statusTone(status) {
  if (status === "closed" || status === "verified") return "green";
  if (status === "resolved" || status === "work_in_progress") return "amber";
  return "blue";
}

export default function TrackComplaint() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const prefill = params.get("id") || "";

  const [id, setId] = useState(prefill);
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const timeline = useMemo(() => {
    if (!item || !item.history) return [];
    return (item.history || []).slice().sort((a, b) => new Date(a.at) - new Date(b.at));
  }, [item]);

  async function load(complaintId) {
    setError("");
    setLoading(true);
    try {
      const data = await apiFetch(`/api/public/complaints/${complaintId}`);
      setItem(data);
    } catch (e) {
      setItem(null);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (prefill) load(prefill);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid" style={{ gap: 18, maxWidth: 980, margin: "0 auto" }}>
      <div>
        <h2 className="page-title">{t("trackComplaint")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          {t("enterComplaintId")}
        </div>
      </div>

      <Card title="Search" subtitle="Complaint IDs look like a Mongo ObjectId (24 chars)">
        <div className="grid grid-2">
          <Field label={t("complaintId")}>
            <input className="input" value={id} onChange={(e) => setId(e.target.value)} placeholder="e.g. 65f..." />
          </Field>
          <div className="kv" style={{ alignItems: "end", justifyContent: "flex-end" }}>
            <Button
              disabled={!id || loading}
              onClick={() => {
                if (id) load(id);
              }}
            >
              {loading ? t("loading") : t("track")}
            </Button>
          </div>
        </div>
      </Card>

      {error ? <div className="alert">{error}</div> : null}

      {item ? (
        <div className="grid grid-2">
          <Card
            title={item.problemType}
            subtitle={item.addressText || ""}
            right={<Badge tone={statusTone(item.status)}>{item.status}</Badge>}
          >
            <div className="muted" style={{ marginTop: -6 }}>{item.description || t("noDescription")}</div>
            <div className="kv" style={{ marginTop: 10 }}>
              <span className="badge">AI: {item.ai && item.ai.yolo && item.ai.yolo.detectedClass ? item.ai.yolo.detectedClass : "pending"}</span>
              <span className="badge">{t("priority")}: {item.ai && item.ai.priority ? item.ai.priority : "low"}</span>
            </div>

            <div className="muted" style={{ marginTop: 12 }}>Media</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 10, marginTop: 8 }}>
              {(item.media || []).map((m, idx) => (
                <div key={idx} className="card" style={{ padding: 10 }}>
                  <div className="muted" style={{ fontSize: 12, marginBottom: 8 }}>{m.kind}</div>
                  {m.contentType && m.contentType.startsWith("video/") ? (
                    <video src={m.url} controls style={{ width: "100%", borderRadius: 10 }} />
                  ) : (
                    <img src={m.url} alt={m.kind} style={{ width: "100%", borderRadius: 10 }} />
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card title={t("timeline")} subtitle={t("timelineSubtitle")}>
            <Timeline history={timeline} />
          </Card>
        </div>
      ) : null}
    </div>
  );
}
