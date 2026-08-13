import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth";
import { TranslationProvider } from "./contexts/TranslationContext";

import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Login from "./pages/Login";
import RoleLogin from "./pages/RoleLogin";
import RegisterCitizen from "./pages/RegisterCitizen";
import ReportIssue from "./pages/ReportIssue";
import TrackComplaint from "./pages/TrackComplaint";
import CitizenDashboard from "./pages/CitizenDashboard";
import AuthorityDashboard from "./pages/AuthorityDashboard";
import CorporatorDashboard from "./pages/CorporatorDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  return (
    <TranslationProvider>
      <Layout>
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="/report" element={<ReportIssue />} />
        <Route path="/track" element={<TrackComplaint />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login/:role" element={<RoleLogin />} />
        <Route path="/register" element={<RegisterCitizen />} />

        <Route
          path="/citizen"
          element={
            <RequireAuth roles={["citizen"]}>
              <CitizenDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/authority"
          element={
            <RequireAuth roles={["authority", "admin"]}>
              <AuthorityDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/corporator"
          element={
            <RequireAuth roles={["corporator", "admin"]}>
              <CorporatorDashboard />
            </RequireAuth>
          }
        />
        <Route
          path="/admin"
          element={
            <RequireAuth roles={["admin"]}>
              <AdminDashboard />
            </RequireAuth>
          }
        />
      </Routes>
    </Layout>
    </TranslationProvider>
  );
}
