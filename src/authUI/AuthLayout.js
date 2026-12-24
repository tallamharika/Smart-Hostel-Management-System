import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiEye, FiEyeOff, FiLock, FiUser, FiUsers, FiCheckCircle, FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { FaBuilding } from "react-icons/fa";
import "./auth-ui.css";

export default function AuthLayout({ mode, children }) {
  const register = mode === "register";
  useEffect(() => {
    const previous = document.title;
    document.title = (register ? "Register" : "Log in") + " | HostelIQ";
    window.scrollTo(0, 0);
    return () => { document.title = previous; };
  }, [register]);

  return (
    <main className={"hiq-auth" + (register ? " hiq-auth-register" : " hiq-auth-login")}>
      <aside className="hiq-auth-visual">
        <div className="hiq-auth-art">
          <img src={register ? "/auth-media/living-space.jpg" : "/auth-media/room-render.jpg"}
            alt={register ? "Three-dimensional architectural illustration of a modern shared living space" : "Three-dimensional architectural render of a contemporary room"}
            fetchPriority="high" />
        </div>
        <div className="hiq-auth-shade" aria-hidden="true" />
        <header className="hiq-auth-visual-header">
          <Link className="hiq-auth-brand" to="/" aria-label="HostelIQ home">
            <span className="hiq-auth-logo"><FaBuilding aria-hidden="true" /></span>
            <span>Hostel<span className="hiq-auth-blue">IQ</span><small>SMART HOSTEL MANAGEMENT</small></span>
          </Link>
        </header>
        <div className="hiq-auth-visual-content">
          <h2>{register ? <>A smarter way to<br/><span>start your stay.</span></> : <>Welcome to<br/><span>connected living.</span></>}</h2>
          <p>{register ? "Create your account to access hostel services or manage your property from one place." : "Your rooms, bookings, fees and hostel operations — organised in a single workspace."}</p>
        </div>
      </aside>
      <section className="hiq-auth-panel" aria-label={register ? "Create your account" : "Sign in to your account"}>
        <div className="hiq-auth-panel-top">
          <Link className="hiq-auth-back" to="/"><FiArrowLeft aria-hidden="true"/> Back to home</Link>
          <span className="hiq-auth-panel-switch">{register ? "Already have an account?" : "New to HostelIQ?"} <Link to={register ? "/login" : "/register"}>{register ? "Log in" : "Register"}</Link></span>
        </div>
        <div className="hiq-auth-panel-body">{children}</div>
      </section>
    </main>
  );
}

export function RoleSelector({ value, onChange, managementValue = "management", disabled = false }) {
  return <div className="hiq-role">
    <span className="hiq-role-label">Account type</span>
    <div className="hiq-role-options" role="group" aria-label="Account type">
      <button type="button" aria-pressed={value === "customer"} className={value === "customer" ? "hiq-is-selected" : ""} disabled={disabled} onClick={() => onChange("customer")}>
        <FiUser aria-hidden="true" /> Customer
      </button>
      <button type="button" aria-pressed={value === managementValue} className={value === managementValue ? "hiq-is-selected" : ""} disabled={disabled} onClick={() => onChange(managementValue)}>
        <FiUsers aria-hidden="true" /> Hostel Management
      </button>
    </div>
  </div>;
}

export function AuthField({ label, name, icon: Icon, type = "text", multiline = false, optional = false, className = "", ...props }) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  const id = "hiq-field-" + name;
  return <div className={"hiq-field " + className}>
    <label htmlFor={id}>{label}{optional && <span className="hiq-optional"> (optional)</span>}</label>
    <div className={"hiq-input-wrap" + (multiline ? " hiq-input-multiline" : "") + (type === "file" ? " hiq-input-file" : "")}>
      {Icon && <Icon className="hiq-input-icon" aria-hidden="true" />}
      {multiline ?
        <textarea id={id} name={name} {...props} /> :
        <input id={id} name={name} type={password && visible ? "text" : type} {...props} />}
      {password && <button type="button" className="hiq-password-toggle" aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()} aria-pressed={visible} onClick={() => setVisible(current => !current)}>
        {visible ? <FiEyeOff aria-hidden="true"/> : <FiEye aria-hidden="true"/>}
      </button>}
    </div>
  </div>;
}

export function AuthNotice({ message, success = false }) {
  if (!message) return null;
  const Icon = success ? FiCheckCircle : FiAlertCircle;
  return <div className={"hiq-auth-notice " + (success ? "hiq-notice-success" : "hiq-notice-error")} role={success ? "status" : "alert"}>
    <Icon aria-hidden="true" /><span>{message}</span>
  </div>;
}

export function AuthSubmit({ pending, children }) {
  return <button className="hiq-auth-submit" type="submit" disabled={pending} aria-busy={pending}>
    {pending ? <span className="hiq-submit-spinner" aria-hidden="true"/> : <FiLock className="hiq-submit-lock" aria-hidden="true" />}
    <span>{children}</span>{!pending && <FiArrowRight aria-hidden="true" />}
  </button>;
}
