import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../state/AuthContext";
import { useTranslation } from "../contexts/TranslationContext";
import Button from "../ui/Button";
import LanguageSelector from "./LanguageSelector";

export default function Layout({ children }) {
  const { me, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ background: "white", boxShadow: "var(--shadow)", borderBottom: "1px solid var(--gray-200)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "32px", height: "32px", background: "var(--primary)", borderRadius: "var(--radius)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold", fontSize: "1rem" }}>
              CP
            </div>
            <Link to="/" style={{ textDecoration: "none", color: "var(--gray-900)", fontWeight: 700, fontSize: "1.25rem" }}>
              CivicPulse
            </Link>
            {me ? <span style={{ fontSize: "0.875rem", color: "var(--gray-500)", textTransform: "capitalize" }}>({me.role})</span> : null}
          </div>

          {/* Language Selector */}
          <LanguageSelector />

          {/* Desktop Navigation */}
          <nav style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
            <Link to="/" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, transition: "color 0.2s" }}>{t("home")}</Link>
            <Link to="/report" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, transition: "color 0.2s" }}>{t("reportIssue")}</Link>
            <Link to="/track" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, transition: "color 0.2s" }}>{t("track")}</Link>
            {me ? (
              <Link
                to={
                  me.role === "citizen"
                    ? "/citizen"
                    : me.role === "authority"
                      ? "/authority"
                      : me.role === "corporator"
                        ? "/corporator"
                        : "/admin"
                }
                style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, transition: "color 0.2s" }}
              >
                {t("dashboard")}
              </Link>
            ) : null}
            {!me ? (
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <Link to="/login/admin" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }}>Admin</Link>
                <Link to="/login/authority" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }}>Authority</Link>
                <Link to="/login/corporator" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }}>Corporator</Link>
                <Link to="/login/citizen" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }}>{t("citizenLogin")}</Link>
                <Link to="/register" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }}>{t("citizenSignup")}</Link>
              </div>
            ) : (
              <Button
                variant="secondary"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                {t("logout")}
              </Button>
            )}
          </nav>

          {/* Mobile menu button (only on small screens) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "0.5rem" }}
            className="mobile-menu-btn"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile menu (only on small screens) */}
        {mobileMenuOpen && (
          <div style={{ borderTop: "1px solid var(--gray-200)", padding: "1rem", background: "white", display: "none" }} className="mobile-menu">
            <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <Link to="/" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>{t("home")}</Link>
              <Link to="/report" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>{t("reportIssue")}</Link>
              <Link to="/track" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500 }} onClick={() => setMobileMenuOpen(false)}>{t("track")}</Link>
              {me ? (
                <Link
                  to={
                    me.role === "citizen"
                      ? "/citizen"
                      : me.role === "authority"
                        ? "/authority"
                        : me.role === "corporator"
                          ? "/corporator"
                          : "/admin"
                  }
                  style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t("dashboard")}
                </Link>
              ) : null}
              {!me ? (
                <>
                  <Link to="/login/admin" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }} onClick={() => setMobileMenuOpen(false)}>Admin</Link>
                  <Link to="/login/authority" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }} onClick={() => setMobileMenuOpen(false)}>Authority</Link>
                  <Link to="/login/corporator" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }} onClick={() => setMobileMenuOpen(false)}>Corporator</Link>
                  <Link to="/login/citizen" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }} onClick={() => setMobileMenuOpen(false)}>{t("citizenLogin")}</Link>
                  <Link to="/register" style={{ textDecoration: "none", color: "var(--gray-600)", fontWeight: 500, fontSize: "0.875rem" }} onClick={() => setMobileMenuOpen(false)}>{t("citizenSignup")}</Link>
                </>
              ) : (
                <Button
                  variant="secondary"
                  onClick={() => {
                    logout();
                    navigate("/");
                    setMobileMenuOpen(false);
                  }}
                >
                  {t("logout")}
                </Button>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main style={{ flex: 1, padding: "2rem 1rem", maxWidth: "1200px", margin: "0 auto", width: "100%" }}>
        {children}
      </main>
    </div>
  );
}
