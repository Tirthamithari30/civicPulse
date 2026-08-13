import React, { useState } from "react";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import MediaPicker from "../ui/MediaPicker";
import { uploadMediaFile } from "../api/media";
import { apiFetch } from "../api/client";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import { Link } from "react-router-dom";

async function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Geolocation not available"));
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await res.json();
          const address = data.display_name || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          resolve({ lat: latitude, lng: longitude, address });
        } catch {
          resolve({ lat: latitude, lng: longitude, address: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}` });
        }
      },
      () => reject(new Error("Failed to get GPS location"))
    );
  });
}

export default function ReportIssue() {
  const { me, token } = useAuth();
  const { t } = useTranslation();

  const [form, setForm] = useState({
    problemType: "Pothole",
    description: "",
    addressText: "",
    wardId: "",
    zoneId: "",
    mediaUrl: ""
  });

  const [gps, setGps] = useState(null);
  const [resolvedAddress, setResolvedAddress] = useState("");
  const [beforeUploads, setBeforeUploads] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  const canSubmit = me && me.role === "citizen";

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="kv" style={{ justifyContent: "space-between" }}>
        <div>
        <h2 className="page-title">{t("reportIssue")}</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Upload photo/video, capture location, and submit a civic complaint.
        </div>
      </div>
      <div className="kv">
        <Link to="/track"><Button variant="secondary">{t("trackComplaint")}</Button></Link>
        {!me ? <Link to="/login/citizen"><Button>{t("citizenLogin")}</Button></Link> : null}
      </div>
    </div>

    {!canSubmit ? (
      <div className="card" style={{ padding: 14 }}>
        <div className="kv" style={{ justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 800 }}>{t("citizenLogin")}</div>
            <div className="muted" style={{ marginTop: 6 }}>Only citizens can submit new complaints.</div>
          </div>
          <div className="kv">
            <Link to="/register"><Button>{t("citizenSignup")}</Button></Link>
            <Link to="/login/citizen"><Button variant="secondary">{t("citizenLogin")}</Button></Link>
          </div>
        </div>
      </div>
    ) : null}

    {error ? <div className="alert">{error}</div> : null}

    {success ? (
      <Card title={t("complaintSubmitted")} subtitle="Complaint created successfully">
        <div className="kv" style={{ justifyContent: "space-between" }}>
          <div>
            <div className="muted">{t("complaintId")}</div>
            <div style={{ fontWeight: 800 }}>{success._id}</div>
            <div className="kv" style={{ marginTop: 10 }}>
              <span className="badge">AI: {success.ai && success.ai.yolo ? success.ai.yolo.detectedClass : "pending"}</span>
              <span className="badge">{t("priority")}: {success.ai && success.ai.priority ? success.ai.priority : "low"}</span>
            </div>
          </div>
          <Link to={`/track?id=${success._id}`}>
            <Button>{t("track")}</Button>
          </Link>
        </div>
      </Card>
    ) : null}

    <div className="grid grid-2">
      <Card
        title={t("mediaUpload")}
        subtitle="Drag & drop is supported by your browser. Camera capture works on mobile."
        right={uploading ? <Badge tone="amber">Uploading...</Badge> : beforeUploads.length ? <Badge tone="green">{beforeUploads.length} uploaded</Badge> : <Badge tone="blue">Required</Badge>}
      >
        <MediaPicker
          label={t("uploadBeforePhotos")}
          multiple={true}
          capture="environment"
          onFilesSelected={async (files) => {
            setError("");
            if (!files.length) {
              setBeforeUploads([]);
              return;
            }
            setUploading(true);
            try {
              const results = [];
              for (const f of files) {
                // eslint-disable-next-line no-await-in-loop
                const up = await uploadMediaFile({ token, file: f });
                results.push({ url: up.url, contentType: up.contentType });
              }
              setBeforeUploads(results);
            } catch (e) {
              setError(e.message);
            } finally {
              setUploading(false);
            }
          }}
        />

        <div className="grid" style={{ marginTop: 10 }}>
          <Field label={t("fallbackMediaUrl")}>
            <input className="input" value={form.mediaUrl} onChange={(e) => setForm((s) => ({ ...s, mediaUrl: e.target.value }))} placeholder="https://..." />
          </Field>
        </div>
      </Card>

      <Card title={t("complaintDetails")} subtitle={t("aiPriorityNote")}>
        <div className="grid" style={{ gap: 12 }}>
          <Field label={t("issueType")} helper={t("selectIssueType")}>
            <select className="select" value={form.problemType} onChange={(e) => setForm((s) => ({ ...s, problemType: e.target.value }))}>
              <option>Pothole</option>
              <option>Garbage</option>
              <option>Street Light</option>
              <option>Water Leakage</option>
            </select>
          </Field>

          <Field label={t("description")} helper={t("provideDescription")}>
            <textarea
              className="input"
                value={form.description}
                onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
                rows={4}
                style={{ resize: "vertical" }}
              />
            </Field>

            <Field label={t("addressOptional")} helper={t("leaveEmptyForGPS")}>
              <input className="input" value={form.addressText} onChange={(e) => setForm((s) => ({ ...s, addressText: e.target.value }))} />
            </Field>

            <div className="grid grid-2">
              <Field label={t("wardIdOptional")} helper={t("optionalWardIdentifier")}>
                <input className="input" value={form.wardId} onChange={(e) => setForm((s) => ({ ...s, wardId: e.target.value }))} />
              </Field>
              <Field label={t("zoneIdOptional")} helper={t("optionalZoneIdentifier")}>
                <input className="input" value={form.zoneId} onChange={(e) => setForm((s) => ({ ...s, zoneId: e.target.value }))} />
              </Field>
            </div>

            <div className="card" style={{ padding: 12, borderStyle: "dashed" }}>
              <div className="kv" style={{ justifyContent: "space-between" }}>
                <div className="muted">
                  {gps ? (
                    <span>
                      📍 {gps.address}
                    </span>
                  ) : (
                    t("gpsNotCaptured")
                  )}
                </div>
                <Button
                  variant="secondary"
                  onClick={async () => {
                    setError("");
                    try {
                      const loc = await getLocation();
                      setGps(loc);
                      setResolvedAddress(loc.address);
                      setForm((s) => ({ ...s, addressText: loc.address }));
                    } catch (e) {
                      setError(e.message);
                    }
                  }}
                >
                  {t("detectLocation")}
                </Button>
              </div>
            </div>

            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Button
                disabled={!canSubmit || uploading || submitting}
                onClick={async () => {
                  setError("");
                  setSuccess(null);
                  setSubmitting(true);
                  try {
                    if (!canSubmit) throw new Error("Citizen login required");

                    const loc = gps || (await getLocation());
                    setGps(loc);

                    const media = beforeUploads.length
                      ? beforeUploads
                      : form.mediaUrl
                        ? [{ url: form.mediaUrl, contentType: "image/jpeg" }]
                        : [];

                    const created = await apiFetch("/api/complaints", {
                      token,
                      method: "POST",
                      body: {
                        problemType: form.problemType,
                        description: form.description || undefined,
                        location: loc,
                        addressText: form.addressText || undefined,
                        wardId: form.wardId || undefined,
                        zoneId: form.zoneId || undefined,
                        media
                      }
                    });

                    setSuccess(created);
                    setForm((s) => ({ ...s, description: "", addressText: "", mediaUrl: "" }));
                    setBeforeUploads([]);
                    setGps(null);
                  } catch (e) {
                    setError(e.message);
                  } finally {
                    setSubmitting(false);
                  }
                }}
              >
                Submit Complaint
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
