import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LandingPage from "./LandingPage";
import PublicLayout from "./publicSite/PublicLayout";
import PublicFeatures from "./publicSite/PublicFeatures";
import SmartInsights from "./publicSite/SmartInsights";
import PublicAbout from "./publicSite/PublicAbout";
import Dashboard from "./pages/Dashboard"; // management dashboard
import Profile from "./pages/Profile";
import CustomerDashboard from "./pages/CustomerDashboard"; // new customer dashboard
import "./App.css";

function AppWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(localStorage.getItem("token") && localStorage.getItem("role")));
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const location = useLocation();

  // Load login state and role from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    if (storedToken && storedRole) {
      setIsLoggedIn(true);
      setRole(storedRole);
    }
  }, []);

  // hide navbar on dashboards/profile if needed
  const hideNavbar =
    location.pathname === "/dashboard" ||
    location.pathname === "/profile" ||
    location.pathname === "/customer-dashboard";

  const isAuthPage = ["/login", "/register"].includes(location.pathname.replace(/\/+$/, ""));
  const isPublicPage = ["/", "/home", "/features", "/smart-insights", "/about"].includes(location.pathname.replace(/\/+$/, "") || "/");

  return (
    <>
      {!isPublicPage && !isAuthPage && (
        <Navbar
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
          setRole={setRole}
          hideLinks={hideNavbar}
        />
      )}

      <Routes>
        {/* Public Pages */}
        <Route element={<PublicLayout isLoggedIn={isLoggedIn} role={role} setIsLoggedIn={setIsLoggedIn} setRole={setRole} />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/features" element={<PublicFeatures />} />
          <Route path="/smart-insights" element={<SmartInsights />} />
          <Route path="/about" element={<PublicAbout />} />
        </Route>
        {/* Retired placeholder pages: preserve old URLs without advertising fictional pricing or contacts. */}
        <Route path="/pricing" element={<Navigate to={isLoggedIn && role === "management" ? "/dashboard" : "/"} replace />} />
        <Route path="/contact" element={<Navigate to={isLoggedIn && role === "management" ? "/dashboard" : "/"} replace />} />

        {/* Auth Pages */}
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setRole={setRole} />} />
        <Route path="/register" element={<Register setIsLoggedIn={setIsLoggedIn} />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn && role === "management" ? (
              <Dashboard setIsLoggedIn={setIsLoggedIn} setRole={setRole} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/customer-dashboard"
          element={
            isLoggedIn && role === "customer" ? (
              <CustomerDashboard setIsLoggedIn={setIsLoggedIn} setRole={setRole} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/profile"
          element={
            isLoggedIn && role === "customer" ? (
              <Profile setIsLoggedIn={setIsLoggedIn} setRole={setRole} />
            ) : isLoggedIn && role === "management" ? (
              <Navigate to="/dashboard" />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
