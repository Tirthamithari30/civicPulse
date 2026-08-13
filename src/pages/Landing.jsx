import React from "react";
import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";

function Feature({ title, desc }) {
  return (
    <div className="card" style={{ padding: 14 }}>
      <div style={{ fontWeight: 800 }}>{title}</div>
      <div className="muted" style={{ marginTop: 6 }}>{desc}</div>
    </div>
  );
}

export default function Landing() {
  const { me } = useAuth();
  const { t } = useTranslation();

  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card" style={{ padding: 18, background: "linear-gradient(135deg, rgba(37,99,235,0.10), rgba(34,197,94,0.08))" }}>
        <div className="grid grid-2" style={{ alignItems: "center" }}>
          <div>
            <div className="kv" style={{ marginBottom: 10 }}>
              <Badge tone="blue">Smart City</Badge>
              <Badge tone="green">AI Governance</Badge>
              <Badge tone="amber">Demo-ready</Badge>
            </div>
            <h1 style={{ margin: 0, fontSize: 34, letterSpacing: -0.2 }}>Smart Civic Issue Intelligence Platform</h1>
            <div className="muted" style={{ marginTop: 10, fontSize: 15 }}>
              Report problems. AI validates & prioritizes. Authorities resolve.
            </div>
            <div className="kv" style={{ marginTop: 14 }}>
              <Link to="/report">
                <Button>{t("reportIssue")}</Button>
              </Link>
              <Link to="/track">
                <Button variant="secondary">{t("trackComplaint")}</Button>
              </Link>
              {!me ? (
                <Link to="/login/citizen">
                  <Button variant="secondary">{t("citizenLogin")}</Button>
                </Link>
              ) : (
                <Link to={me.role === "citizen" ? "/citizen" : me.role === "authority" ? "/authority" : me.role === "corporator" ? "/corporator" : "/admin"}>
                  <Button variant="secondary">Go to Dashboard</Button>
                </Link>
              )}
            </div>
          </div>
          <div>
            <Card title="How it works" subtitle="3 steps from report to resolution">
              <ol className="muted" style={{ marginTop: 0 }}>
                <li>Upload photo/video (camera supported)</li>
                <li>AI verifies & prioritizes</li>
                <li>Authority assigns → Corporator resolves → Authority verifies</li>
              </ol>
            </Card>
          </div>
        </div>
      </div>

      <div>
        <h2 className="page-title">Key Features</h2>
        <div className="muted" style={{ marginTop: 6 }}>Designed for transparency, speed, and accountability.</div>
      </div>
      <div className="grid grid-2">
        <Feature title="AI Issue Detection" desc="Placeholder pipeline that can be upgraded to YOLOv8 + OpenCV face blur." />
        <Feature title="Geo-tagged Reporting" desc="GPS capture required to reduce spam and enable ward heatmaps." />
        <Feature title="Real-time Tracking" desc="Track by Complaint ID with status timeline." />
        <Feature title="Citizen Trust Score" desc="Rewards points and trust score increase when complaints are verified & closed." />
        <Feature title="Auto Escalation" desc="Ready for rule-based escalation (priority + age + ward load)." />
        <Feature title="Civic Rewards" desc="Badges and points for verified contributions." />
      </div>

      <div className="grid grid-2">
        <Card title="Impact" subtitle="A demo-friendly experience with real governance value">
          <ul className="muted" style={{ marginTop: 0 }}>
            <li>Faster resolution with priority routing</li>
            <li>Transparent governance with status history</li>
            <li>Citizen participation with rewards</li>
          </ul>
        </Card>
        <Card title="Team" subtitle="TechSpire — Hackathon Build">
          <div className="muted">Contact: add your email/phone here</div>
          <div className="muted" style={{ marginTop: 10 }}>Tech stack: React + Node.js + MongoDB + Firebase Storage (optional)</div>
        </Card>
      </div>

      <div className="muted" style={{ textAlign: "center", padding: "10px 0" }}>
        © {new Date().getFullYear()} CivicPulse • Team TechSpire
      </div>
    </div>
  );
}
