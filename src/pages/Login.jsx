import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      <Card title={t("login")} subtitle="Use your role credentials to access your dashboard.">
        {error ? <div className="alert" style={{ marginBottom: 12 }}>{error}</div> : null}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            try {
              const data = await login(email, password);
              if (data.role === "citizen") navigate("/citizen");
              else if (data.role === "authority") navigate("/authority");
              else if (data.role === "corporator") navigate("/corporator");
              else navigate("/admin");
            } catch (err) {
              setError(err.message);
            }
          }}
        >
          <div className="grid">
            <Field label={t("email")}>
              <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <Field label={t("password")}>
              <input
                className="input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <div className="kv" style={{ justifyContent: "flex-end" }}>
              <Button type="submit">{t("login")}</Button>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
