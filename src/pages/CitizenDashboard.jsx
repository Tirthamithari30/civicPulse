import React, { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Timeline from "../components/Timeline";

export default function CitizenDashboard() {
  const { token } = useAuth();
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    const data = await apiFetch("/api/complaints/mine", { token });
    setItems(data);
  }

  useEffect(() => {
    load().catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div>
        <h2 className="page-title">{t("citizenDashboard")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Track progress without exposing your identity to municipal staff.
        </div>
      </div>

      {error ? <div className="alert">{error}</div> : null}

      <div className="grid" style={{ gap: 12 }}>
        <div className="kv" style={{ justifyContent: "space-between" }}>
          <h3 style={{ margin: 0 }}>{t("yourComplaints")}</h3>
          <span className="muted">{items.length} total</span>
        </div>

        {items.map((c) => (
          <Card
            key={c._id}
            title={c.problemType}
            subtitle={c.addressText || ""}
            right={
              <Badge
                tone={
                  c.status === "closed" || c.status === "verified" || c.status === "resolved" ? "green" : "blue"
                }
              >
                {c.status}
              </Badge>
            }
          >
            <div className="muted" style={{ marginTop: -6, marginBottom: 10 }}>
              {c.description || t("noDescription")}
            </div>
            <div className="kv" style={{ marginBottom: 10 }}>
              <span className="badge">ID: {c._id}</span>
              <span className="badge">AI: {c.ai && c.ai.yolo && c.ai.yolo.detectedClass ? c.ai.yolo.detectedClass : "pending"}</span>
              <span className="badge">{t("priority")}: {c.ai && c.ai.priority ? c.ai.priority : "low"}</span>
            </div>
            <div className="muted">{t("timeline")}</div>
            <Timeline history={c.history || []} />
          </Card>
        ))}
      </div>
    </div>
  );
}
