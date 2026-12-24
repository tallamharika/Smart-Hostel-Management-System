import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiMail, FiLock, FiHome, FiMapPin, FiGrid, FiImage, FiFileText } from "react-icons/fi";
import AuthLayout, { AuthField, RoleSelector, AuthNotice, AuthSubmit } from "../authUI/AuthLayout";

export default function Register() {
  const [activeTab, setActiveTab] = useState("customer");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const management = activeTab === "hostel";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    hostelName: "",
    location: "",
    roomsAvailable: "",
    roomDetails: "",
    file: null
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData(current => ({ ...current, [name]: type === "file" ? (files[0] || null) : value }));
    if (message) setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (pending) return;
    setMessage("");
    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match. Please check both entries.");
      return;
    }

    const role = management ? "management" : "customer";
    let payload;
    const headers = {};

    if (management) {
      payload = new FormData();
      payload.append("email", formData.email);
      payload.append("name", formData.hostelName);
      payload.append("location", formData.location);
      payload.append("roomsAvailable", formData.roomsAvailable);
      payload.append("roomDetails", formData.roomDetails);
      payload.append("password", formData.password);
      payload.append("role", role);
      if (formData.file) payload.append("file", formData.file);
    } else {
      payload = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role
      };
      headers["Content-Type"] = "application/json";
    }

    setPending(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: management ? payload : JSON.stringify(payload),
        headers
      });
      let data;
      try {
        data = await res.json();
      } catch {
        data = { message: "Invalid server response" };
      }
      if (res.ok) {
        navigate("/login", { state: { registrationNotice: data.message || "Registration successful! You can now log in.", registeredRole: role } });
      } else {
        setMessage(data.message || "Registration failed. Please try again.");
        setPending(false);
      }
    } catch (err) {
      setMessage(err.message || "Failed to connect to backend.");
      setPending(false);
    }
  };

  const changeTab = nextTab => {
    setActiveTab(nextTab);
    setMessage("");
  };

  const fieldProps = name => ({ name, value: formData[name], onChange: handleChange, required: true, disabled: pending });

  return (
    <AuthLayout mode="register">
      <div className={"hiq-auth-form-width" + (management ? " hiq-management-form" : "")}>
        <div className="hiq-form-heading">
          <h1>Create an account</h1>
          <p>{management ? "Enter your hostel information to set up your management account." : "Join HostelIQ to manage your hostel experience."}</p>
        </div>
        <RoleSelector value={activeTab} onChange={changeTab} managementValue="hostel" disabled={pending} />
        <form className="hiq-credential-form" onSubmit={handleSubmit}>
          <div className={management ? "hiq-register-grid" : "hiq-register-stack"}>
            {!management && <AuthField {...fieldProps("fullName")} label="Full name" icon={FiUser} placeholder="Your full name" autoComplete="name" />}
            <AuthField {...fieldProps("email")} label="Email address" type="email" icon={FiMail} placeholder="you@example.com" autoComplete="email" className="hiq-span-all" />
            {management && <>
              <AuthField {...fieldProps("hostelName")} label="Hostel name" icon={FiHome} placeholder="Hostel name" autoComplete="organization" />
              <AuthField {...fieldProps("location")} label="Location" icon={FiMapPin} placeholder="City or address" autoComplete="street-address" />
              <AuthField {...fieldProps("roomsAvailable")} label="Rooms available" type="number" icon={FiGrid} placeholder="Number of rooms" />
              <AuthField name="file" label="Hostel photo" type="file" icon={FiImage} optional onChange={handleChange} disabled={pending} />
              {formData.file && <p className="hiq-upload-selection hiq-span-all">Selected file: {formData.file.name}</p>}
              <AuthField {...fieldProps("roomDetails")} label="Room types & costs" multiline icon={FiFileText} placeholder="Describe available room types and prices" rows={2} className="hiq-span-all" />
            </>}
            <AuthField {...fieldProps("password")} label="Password" type="password" icon={FiLock} placeholder="Create a password" autoComplete="new-password" />
            <AuthField {...fieldProps("confirmPassword")} label="Confirm password" type="password" icon={FiLock} placeholder="Repeat your password" autoComplete="new-password" />
          </div>
          <AuthNotice message={message} />
          <AuthSubmit pending={pending}>{pending ? "Creating account…" : management ? "Create management account" : "Create account"}</AuthSubmit>
        </form>
        <div className="hiq-auth-form-footer">Already registered? <Link to="/login">Log in</Link></div>
      </div>
    </AuthLayout>
  );
}
