import React from "react";
import { useTranslation } from "../contexts/TranslationContext";

export default function LanguageSelector() {
  const { language, changeLanguage, t } = useTranslation();

  return (
    <div style={{ position: "relative" }}>
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        style={{
          padding: "0.375rem 0.75rem",
          fontSize: "0.875rem",
          border: "1px solid var(--gray-300)",
          borderRadius: "var(--radius)",
          background: "white",
          cursor: "pointer"
        }}
      >
        <option value="en">{t("english")}</option>
        <option value="hi">{t("hindi")}</option>
        <option value="mr">{t("marathi")}</option>
        <option value="kn">{t("kannada")}</option>
        <option value="te">{t("telugu")}</option>
        <option value="gu">{t("gujarati")}</option>
      </select>
    </div>
  );
}
