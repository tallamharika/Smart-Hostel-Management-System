import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { FaArrowRight, FaBed, FaCalendarCheck, FaWallet, FaUsers, FaIdCard, FaBriefcase, FaCheckCircle } from "react-icons/fa";

const capabilities = [
  { icon: FaBed, title: "Room management", text: "View room details and manage allocations and availability.", audience: "Management", image: "/images/h2.jpg", alt: "Hostel bunk beds with curtains" },
  { icon: FaCalendarCheck, title: "Hostel browsing & bookings", text: "Explore hostels and keep track of your booking records.", audience: "Residents", image: "/images/h1.jpg", alt: "Hostel common area with city views" },
  { icon: FaWallet, title: "Fee tracking", text: "Review student fees and payment records.", audience: "Residents & management" },
  { icon: FaUsers, title: "Student records", text: "Add and update student details and track current and departed residents.", audience: "Management" },
  { icon: FaIdCard, title: "Personal profile", text: "Access your account and personal information.", audience: "Residents" },
  { icon: FaBriefcase, title: "Employee management", text: "Organise employee records, working status and payments.", audience: "Management" }
];

export default function PublicFeatures() {
  const { isLoggedIn, dashboard } = useOutletContext();
  return <div className="hq-page hq-container hq-interior">
    <div className="hq-page-intro hq-feature-intro">
      <div><div className="hq-kicker"><span /> PLATFORM FEATURES</div><h1>Everything your<br /> hostel <em>needs.</em></h1><p>Manage accommodation, student services and administration in one connected system.</p></div>
      <div className="hq-intro-photo"><img src="/images/hostel-bg.jpg" alt="Bright shared hostel reception and lounge" /><div><FaCheckCircle /> Connected hostel operations</div></div>
    </div>
    <section className="hq-feature-grid" aria-label="Hostel features">
      {capabilities.map(({ icon: Icon, title, text, audience, image, alt }) => <article className={"hq-feature-card" + (image ? " hq-photo-card" : "")} key={title}>
        {image && <img src={image} alt={alt} loading="lazy" />}
        <div className="hq-feature-body"><span className="hq-icon"><Icon /></span><span className="hq-audience">{audience}</span><h2>{title}</h2><p>{text}</p></div>
      </article>)}
    </section>
    <div className="hq-page-cta"><div><h2>Designed for simpler hostel operations.</h2><p>Open your account or discover the planned intelligence features.</p></div><div className="hq-actions"><Link className="hq-outline-button" to="/smart-insights">Smart insights <FaArrowRight /></Link><Link className="hq-button" to={isLoggedIn ? dashboard : "/login"}>{isLoggedIn ? "Dashboard" : "Log in"} <FaArrowRight /></Link></div></div>
  </div>;
}
