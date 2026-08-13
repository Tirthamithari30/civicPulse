import React, { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function AuthorityDashboard() {
  const { token } = useAuth();
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [corporators, setCorporators] = useState([]);
  const [selectedCorporatorId, setSelectedCorporatorId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function load() {
    try {
      const data = await apiFetch("/api/authority/complaints", { token });
      setItems(data);
    } catch (e) {
      setError(`Failed to load complaints: ${e.message}`);
    }
  }

  async function loadCorporators() {
    try {
      const data = await apiFetch("/api/authority/corporators", { token });
      setCorporators(data);
    } catch (e) {
      setError(`Failed to load corporators: ${e.message}`);
    }
  }

  useEffect(() => {
    Promise.all([load(), loadCorporators()]).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const newComplaints = items.filter((c) => c.status === "submitted" || c.status === "triaged");
  const inProgressComplaints = items.filter((c) => c.status === "assigned" || c.status === "work_in_progress");
  const resolvedComplaints = items.filter((c) => c.status === "resolved" || c.status === "verified" || c.status === "closed");

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div>
        <h2 className="page-title">{t("authorityDashboard")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Citizen identity is not available in this view by design.
        </div>
      </div>

      {error ? <div className="alert">{error}</div> : null}
      {success ? <div className="alert" style={{ background: "#10b981", color: "#fff" }}>{success}</div> : null}

      <div className="grid grid-2">
        <Card title={t("assign")} subtitle={t("assignCorporatorNote")}>
          <Field label={t("corporator")} helper={t("chooseCorporator")}>
            <select
              className="select"
              value={selectedCorporatorId}
              onChange={(e) => setSelectedCorporatorId(e.target.value)}
            >
              <option value="">-- Choose corporator --</option>
              {corporators.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.staffProfile?.displayName || c.email}
                </option>
              ))}
            </select>
          </Field>
          <div className="muted" style={{ marginTop: 10 }}>
            Corporators are created via Admin Dashboard.
          </div>
        </Card>
      </div>

      <div className="grid" style={{ gap: 18 }}>
        <Card title={t("newComplaints")} subtitle={t("newComplaintsNote")} right={<Badge tone="blue">{newComplaints.length}</Badge>}>
          <div className="grid">
            {newComplaints.map((c) => (
              <Card
                key={c._id}
                title={c.problemType}
                subtitle={c.description || t("noDescription")}
                right={<Badge tone="blue">{c.status}</Badge>}
              >
                <div className="muted">{c.addressText || ""}</div>
                <div className="kv" style={{ justifyContent: "flex-end" }}>
                  <Button
                    variant="secondary"
                    onClick={async () => {
                      setError("");
                      setSuccess("");
                      if (!selectedCorporatorId) {
                        setError(t("selectCorporatorFirst"));
                        return;
                      }
                      try {
                        await apiFetch(`/api/authority/complaints/${c._id}/assign`, {
                          token,
                          method: "POST",
                          body: { corporatorId: selectedCorporatorId }
                        });
                        const corporatorName = corporators.find((corp) => corp._id === selectedCorporatorId)?.staffProfile?.displayName || selectedCorporatorId;
                        setSuccess(t("complaintAssigned", { id: c._id, corporator: corporatorName }));
                        await load();
                      } catch (e) {
                        setError(e.message);
                      }
                    }}
                  >
                    {t("assign")}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        <Card title={t("inProgress")} subtitle={t("inProgressNote")} right={<Badge tone="amber">{inProgressComplaints.length}</Badge>}>
          <div className="grid">
            {inProgressComplaints.map((c) => (
              <Card
                key={c._id}
                title={c.problemType}
                subtitle={c.description || t("noDescription")}
                right={<Badge tone="amber">{c.status}</Badge>}
              >
                <div className="muted">{c.addressText || ""}</div>
                <div className="muted">{t("assignedTo")}: {corporators.find((corp) => corp._id === c.assignedToCorporatorId)?.staffProfile?.displayName || c.assignedToCorporatorId}</div>
              </Card>
            ))}
          </div>
        </Card>

        <Card title={t("resolved")} subtitle={t("resolvedNote")} right={<Badge tone="green">{resolvedComplaints.length}</Badge>}>
          <div className="grid">
            {resolvedComplaints.map((c) => (
              <Card
                key={c._id}
                title={c.problemType}
                subtitle={c.description || t("noDescription")}
                right={<Badge tone="green">{c.status}</Badge>}
              >
                <div className="muted">{c.addressText || ""}</div>
                <div className="muted">{t("assignedTo")}: {corporators.find((corp) => corp._id === c.assignedToCorporatorId)?.staffProfile?.displayName || c.assignedToCorporatorId}</div>
              </Card>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
