import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

export default function Home() {
  const { me } = useAuth();
  const { t } = useTranslation();

  if (me && me.role === "citizen") {
    return (
      <div className="grid" style={{ gap: 18 }}>
        <div>
          <h2 className="page-title">{t("welcomeBack")}</h2>
          <div className="muted" style={{ marginTop: 6 }}>
            Use CivicPulse to report civic issues with location + media, and track progress with your complaint ID.
          </div>
        </div>

        <div className="grid grid-2">
          <Card
            title={t("reportIssue")}
            subtitle="Submit a clear description, add a photo/video, and capture your location."
            right={<Badge tone="blue">Recommended</Badge>}
          >
            <div className="muted" style={{ marginBottom: 10 }}>
              For faster resolution:
            </div>
            <ol className="muted" style={{ marginTop: 0 }}>
              <li>Choose the correct issue type</li>
              <li>Add a short, specific description (what/where/when)</li>
              <li>Attach a clear photo/video (show the issue and surrounding landmark)</li>
              <li>Use GPS detection for accurate routing</li>
            </ol>
            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Link to="/report">
                <Button>{t("reportIssue")}</Button>
              </Link>
            </div>
          </Card>

          <Card
            title={t("trackComplaint")}
            subtitle="Check updates using your complaint ID from the submission success screen."
            right={<Badge tone="green">Live status</Badge>}
          >
            <div className="muted" style={{ marginBottom: 10 }}>
              Keep your complaint ID safe. You can track even without logging in.
            </div>
            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Link to="/track">
                <Button variant="secondary">{t("trackComplaint")}</Button>
              </Link>
            </div>
          </Card>

          <Card
            title={t("citizenDashboard")}
            subtitle="View your submitted complaints and updates."
            right={<Badge tone="gray">Citizen</Badge>}
          >
            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Link to="/citizen">
                <Button variant="secondary">Open Dashboard</Button>
              </Link>
            </div>
          </Card>

          <Card
            title="Tips"
            subtitle="Help the team resolve your issue quickly."
            right={<Badge tone="yellow">Best practices</Badge>}
          >
            <ol className="muted" style={{ marginTop: 0 }}>
              <li>Avoid duplicate reports for the same issue</li>
              <li>Upload “before” media; you can add new media later if needed</li>
              <li>If the issue is urgent (safety), mention it clearly in the description</li>
            </ol>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div>
        <h2 className="page-title">Citizen Access</h2>
        <div className="muted" style={{ marginTop: 6 }}>
          Sign up or log in to report issues and track progress.
        </div>
      </div>

      <div className="grid grid-2">
        <Card
          title="Citizen"
          subtitle="Report issues anonymously to officials. Track progress end-to-end."
          right={<Badge tone="green">Signup enabled</Badge>}
        >
          <div className="kv" style={{ marginBottom: 10 }}>
            <span className="badge">Potholes</span>
            <span className="badge">Garbage</span>
            <span className="badge">Street Light</span>
          </div>
          {!me ? (
            <div className="kv">
              <Link to="/register">
                <Button>Citizen Signup</Button>
              </Link>
              <Link to="/login/citizen">
                <Button variant="secondary">Citizen Login</Button>
              </Link>
            </div>
          ) : me.role === "citizen" ? (
            <Link to="/citizen">
              <Button>Open Citizen Dashboard</Button>
            </Link>
          ) : (
            <div className="muted">You are logged in as {me.role}.</div>
          )}
        </Card>

        <Card
          title="Staff Login"
          subtitle="Admin creates Authority and Corporator accounts."
          right={<Badge tone="blue">Staff</Badge>}
        >
          <div className="kv">
            <Link to="/login/admin">
              <Button>Admin Login</Button>
            </Link>
            <Link to="/login/authority">
              <Button variant="secondary">Authority Login</Button>
            </Link>
            <Link to="/login/corporator">
              <Button variant="secondary">Corporator Login</Button>
            </Link>
          </div>
          <div className="muted" style={{ marginTop: 10 }}>
            Authority/Corporator accounts are created by Admin.
          </div>
        </Card>
      </div>
    </div>
  );
}
