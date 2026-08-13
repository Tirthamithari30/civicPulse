import React, { useState, useEffect } from "react";
import { apiFetch } from "../api/client";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function AdminDashboard() {
  const { token } = useAuth();
  const { t } = useTranslation();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [form, setForm] = useState({
    role: "authority",
    email: "",
    password: "",
    displayName: "",
    wardId: "",
    zoneId: ""
  });

  async function loadComplaints() {
    try {
      const data = await apiFetch("/api/complaints", { token });
      setComplaints(data);
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    loadComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid" style={{ gap: 18, maxWidth: 820, margin: "0 auto" }}>
      <div>
        <h2 className="page-title">{t("adminDashboard")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Create Authority/Corporator accounts. Admin is the only role allowed to see citizen identities.
        </div>
      </div>

      {error ? <div className="alert">{error}</div> : null}
      {success ? (
        <div className="card" style={{ borderColor: "rgba(34,197,94,0.25)", background: "rgba(34,197,94,0.08)" }}>
          <div className="kv">
            <Badge tone="green">Success</Badge>
            <span>{success}</span>
          </div>
        </div>
      ) : null}

      <Card title={t("createAuthorityCorporator")} subtitle="Staff cannot self-register. Generate credentials here.">
        <div className="grid grid-2">
          <Field label={t("role")}>
            <select className="select" value={form.role} onChange={(e) => setForm((s) => ({ ...s, role: e.target.value }))}>
              <option value="authority">authority</option>
              <option value="corporator">corporator</option>
            </select>
          </Field>
          <Field label={t("displayName")}>
            <input className="input" value={form.displayName} onChange={(e) => setForm((s) => ({ ...s, displayName: e.target.value }))} />
          </Field>
          <Field label={t("email")}>
            <input className="input" value={form.email} onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))} />
          </Field>
          <Field label={t("password")}>
            <input className="input" type="password" value={form.password} onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))} />
          </Field>
          <Field label={t("wardIdOptional")}>
            <input className="input" value={form.wardId} onChange={(e) => setForm((s) => ({ ...s, wardId: e.target.value }))} />
          </Field>
          <Field label={t("zoneIdOptional")}>
            <input className="input" value={form.zoneId} onChange={(e) => setForm((s) => ({ ...s, zoneId: e.target.value }))} />
          </Field>

          <div style={{ gridColumn: "1 / -1" }}>
            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Button
                onClick={async () => {
                  setError("");
                  setSuccess("");
                  try {
                    const payload = {
                      role: form.role,
                      email: form.email,
                      password: form.password,
                      staffProfile: {
                        displayName: form.displayName,
                        wardId: form.wardId || undefined,
                        zoneId: form.zoneId || undefined
                      }
                    };

                    const created = await apiFetch("/api/admin/users", { token, method: "POST", body: payload });
                    setSuccess(`Created ${created.role}: ${created.id}`);
                    setForm((s) => ({ ...s, email: "", password: "" }));
                  } catch (e) {
                    setError(e.message);
                  }
                }}
              >
                {t("createUser")}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <Card
        title={t("manageComplaints")}
        subtitle={t("deleteComplaintsNote")}
        right={<Badge tone="red">{selectedIds.size} {t("selected")}</Badge>}
      >
        {complaints.length === 0 ? (
          <div className="muted">{t("noComplaintsFound")}</div>
        ) : (
          <>
            <div className="grid" style={{ gap: 10 }}>
              {complaints.map((c) => (
                <label key={c._id} className="card" style={{ cursor: "pointer", padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.has(c._id)}
                    onChange={(e) => {
                      const newSet = new Set(selectedIds);
                      if (e.target.checked) newSet.add(c._id);
                      else newSet.delete(c._id);
                      setSelectedIds(newSet);
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: "bold" }}>{c.problemType}</div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      {c.addressText || t("noAddress")} • {c.status}
                    </div>
                  </div>
                </label>
              ))}
            </div>
            <div className="kv" style={{ justifyContent: "flex-end", marginTop: 12 }}>
              <Button
                variant="danger"
                disabled={selectedIds.size === 0 || deleting}
                onClick={async () => {
                  const confirmed = window.confirm(t("deleteComplaintsConfirm"));
                  if (!confirmed) return;

                  setError("");
                  setSuccess("");
                  setDeleting(true);
                  try {
                    const results = await Promise.allSettled(
                      Array.from(selectedIds).map((id) =>
                        apiFetch(`/api/complaints/${id}`, { token, method: "DELETE" })
                      )
                    );
                    const deleted = results.filter((r) => r.status === "fulfilled").length;
                    const failed = results.filter((r) => r.status === "rejected");
                    if (deleted) setSuccess(t("deletedComplaints", { count: deleted }));
                    if (failed.length) setError(t("failedToDeleteComplaints", { count: failed.length }));
                    setSelectedIds(new Set());
                    await loadComplaints();
                  } catch (e) {
                    setError(e.message);
                  } finally {
                    setDeleting(false);
                  }
                }}
              >
                {deleting ? t("deleting") : t("deleteSelected", { count: selectedIds.size })}
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
