import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";

const roleMeta = {
  admin: { titleKey: "adminDashboard", subtitleKey: "adminLoginSubtitle" },
  authority: { titleKey: "authorityDashboard", subtitleKey: "authorityLoginSubtitle" },
  corporator: { titleKey: "corporatorDashboard", subtitleKey: "corporatorLoginSubtitle" },
  citizen: { titleKey: "citizenLogin", subtitleKey: "loginToTrack" }
};

export default function RoleLogin() {
  const { role } = useParams();
  const meta = useMemo(() => roleMeta[role] || roleMeta.citizen, [role]);
  const { t } = useTranslation();

  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      <Card title={t(meta.titleKey)} subtitle={t(meta.subtitleKey)}>
        {error ? (
          <div className="alert" style={{ marginBottom: 12 }}>
            {t("loginFailed")}
          </div>
        ) : null}

        <form>
          <Field label={t("email")}>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("email")}
            />
          </Field>
          <Field label={t("password")}>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t("password")}
            />
          </Field>
          <div className="kv" style={{ justifyContent: "space-between" }}>
            <div className="kv">
              <Link to="/">
                <Button variant="secondary">{t("back")}</Button>
              </Link>
              {role === "citizen" ? (
                <Link to="/register">
                  <Button variant="secondary">{t("citizenSignup")}</Button>
                </Link>
              ) : null}
            </div>
            <Button
              onClick={async () => {
                setError("");
                try {
                  await login(email, password, role);
                  navigate(
                    role === "citizen"
                      ? "/citizen"
                      : role === "authority"
                        ? "/authority"
                        : role === "corporator"
                          ? "/corporator"
                          : "/admin"
                  );
                } catch (e) {
                  setError(t("loginFailed"));
                }
              }}
            >
              {t("login")}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
