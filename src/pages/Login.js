import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiMail, FiLock } from "react-icons/fi";
import AuthLayout, { AuthField, RoleSelector, AuthNotice, AuthSubmit } from "../authUI/AuthLayout";
import "../App.css";
import "../auth.css";

function Login({ setIsLoggedIn, setRole }) {
  const location = useLocation();
  const [role, setLocalRole] = useState(() => location.state?.registeredRole === "management" ? "management" : "customer");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(location.state?.registrationNotice || "");
  const [pending, setPending] = useState(false);
  const redirectTimer = useRef(null);
  const navigate = useNavigate();

  useEffect(() => () => clearTimeout(redirectTimer.current), []);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (pending) return;
    setMessage("");
    setSuccess("");

    const email = e.currentTarget.elements.email.value;
    const password = e.currentTarget.elements.password.value;
    if (!email || !password) return;

    setPending(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/api/auth/login", {
        email,
        password,
        selectedRole: role
      });

      const { token, role: backendRole, userId } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("role", backendRole);
      if (userId) localStorage.setItem("userId", userId);

      setIsLoggedIn(true);
      setRole(backendRole);
      setLocalRole(backendRole);
      setSuccess("Login successful! Redirecting…");

      redirectTimer.current = setTimeout(() => {
        if (backendRole === "management") navigate("/dashboard");
        else if (backendRole === "customer") navigate("/customer-dashboard");
        else navigate("/");
      }, 500);
    } catch (err) {
      if (err.response?.status === 404) {
        setMessage("You are not registered. Please register first.");
      } else if (err.response?.status === 401) {
        setMessage("Invalid email or password.");
      } else {
        setMessage("Login failed. Please try again.");
      }
      setPending(false);
    }
  };

  const changeRole = (nextRole) => {
    setLocalRole(nextRole);
    setMessage("");
    setSuccess("");
  };

  return (
    <AuthLayout mode="login">
      <div className="hiq-auth-form-width">
        <div className="hiq-form-heading">
          <h1>Welcome back</h1>
          <p>Choose your account type and sign in to your workspace.</p>
        </div>
        <RoleSelector value={role} onChange={changeRole} disabled={pending} />
        <form className="hiq-credential-form" key={role} onSubmit={handleLogin}>
          <AuthField name="email" label="Email address" type="email" icon={FiMail}
            placeholder="Enter your email" autoComplete="email" required disabled={pending} />
          <AuthField name="password" label="Password" type="password" icon={FiLock}
            placeholder="Enter your password" autoComplete="current-password" required disabled={pending} />
          <AuthNotice message={message} />
          <AuthNotice message={success} success />
          <AuthSubmit pending={pending}>{pending ? "Signing in…" : role === "management" ? "Log in to management" : "Log in"}</AuthSubmit>
        </form>
        <div className="hiq-auth-form-footer">Don't have an account? <Link to="/register">Create an account</Link></div>
      </div>
    </AuthLayout>
  );
}

export default Login;
