import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Card from "../ui/Card";
import Field from "../ui/Field";
import Button from "../ui/Button";

export default function RegisterCitizen() {
  const { registerCitizen } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [form, setForm] = useState({
    email: "",
    password: "",
    fullName: "",
    phone: "",
    address: ""
  });
  const [error, setError] = useState("");

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <Card
        title={t("citizenSignup")}
        subtitle="Your identity stays private from Authority/Corporator. Only Admin can view citizen names."
      >
        {error ? <div className="alert" style={{ marginBottom: 12 }}>{error}</div> : null}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            try {
              await registerCitizen({
                email: form.email,
                password: form.password,
                fullName: form.fullName,
                phone: form.phone || undefined,
                address: form.address || undefined
              });
              navigate("/citizen");
            } catch (err) {
              setError(err.message);
            }
          }}
        >
          <div className="grid grid-2">
            <Field label={t("name")}>
              <input
                className="input"
                value={form.fullName}
                onChange={(e) => setForm((s) => ({ ...s, fullName: e.target.value }))}
              />
            </Field>
            <Field label={t("email")}>
              <input
                className="input"
                value={form.email}
                onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
              />
            </Field>
            <Field label={t("password")}>
              <input
                className="input"
                type="password"
                value={form.password}
                onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
              />
            </Field>
            <Field label={t("phone") + " (optional)"}>
              <input
                className="input"
                value={form.phone}
                onChange={(e) => setForm((s) => ({ ...s, phone: e.target.value }))}
              />
            </Field>
            <div style={{ gridColumn: "1 / -1" }}>
              <Field label={t("address") + " (optional)"}>
                <input
                  className="input"
                  value={form.address}
                  onChange={(e) => setForm((s) => ({ ...s, address: e.target.value }))}
                />
              </Field>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <div className="kv" style={{ justifyContent: "flex-end" }}>
                <Button type="submit">{t("createAccount")}</Button>
              </div>
            </div>
          </div>
        </form>
      </Card>
    </div>
  );
}
