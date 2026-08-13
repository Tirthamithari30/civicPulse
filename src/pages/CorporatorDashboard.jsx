import React, { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function CorporatorDashboard() {
  const { token } = useAuth();
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function load() {
    const data = await apiFetch("/api/corporator/complaints", { token });
    setItems(data);
  }

  useEffect(() => {
    load().catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div>
        <h2 className="page-title">{t("corporatorDashboard")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Citizen identity is not available in this view by design.
        </div>
      </div>

      {error ? <div className="alert">{error}</div> : null}
      {success ? <div className="alert" style={{ background: "#10b981", color: "#fff" }}>{success}</div> : null}

      <div className="kv" style={{ justifyContent: "space-between" }}>
        <h3 style={{ margin: 0 }}>{t("assignedComplaints")}</h3>
        <span className="muted">{items.length} {t("items")}</span>
      </div>

      <div className="grid">
        {items.map((c) => (
          <Card
            key={c._id}
            title={c.problemType}
            subtitle={c.description || t("noDescription")}
            right={<Badge tone={c.status === "work_in_progress" ? "amber" : "blue"}>{c.status}</Badge>}
          >
            <div className="muted" style={{ marginBottom: 10 }}>{c.addressText || ""}</div>
            <div className="grid" style={{ gap: 10 }}>
              {c.status === "assigned" ? (
                <div className="kv">
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      setError("");
                      setSuccess("");
                      try {
                        await apiFetch(`/api/corporator/complaints/${c._id}/start`, { token, method: "POST" });
                        setSuccess(t("startedWork", { id: c._id }));
                        await load();
                      } catch (e) {
                        setError(e.message);
                      }
                    }}
                  >
                    {t("startWork")}
                  </Button>
                  <Button
                    variant="primary"
                    onClick={async () => {
                      setError("");
                      try {
                        const media = afterUploads.length
                          ? afterUploads
                          : afterUrl
                            ? [{ url: afterUrl, contentType: "image/jpeg" }]
                            : [];
                        await apiFetch(`/api/corporator/complaints/${c._id}/resolve`, {
                          token,
                          method: "POST",
                          body: { media }
                        });
                        setAfterUrl("");
                        setAfterUploads([]);
                        await load();
                      } catch (e) {
                        setError(e.message);
                      }
                    }}
                  >
                    {t("workDone")}
                  </Button>
                </div>
              ) : null}
              <div className="kv" style={{ justifyContent: "flex-end" }}>
                <Button
                  onClick={async () => {
                    setError("");
                    setSuccess("");
                    try {
                      await apiFetch(`/api/corporator/complaints/${c._id}/resolve`, {
                        token,
                        method: "POST",
                        body: { media: [] }
                      });
                      setSuccess(t("markedResolved", { id: c._id }));
                      await load();
                    } catch (e) {
                      setError(e.message);
                    }
                  }}
                >
                  {t("markResolved")}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
