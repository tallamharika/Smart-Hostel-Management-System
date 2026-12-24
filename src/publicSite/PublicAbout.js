import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import { FaArrowRight, FaBuilding, FaUserGraduate, FaUsersCog, FaLayerGroup, FaShieldAlt } from "react-icons/fa";

export default function PublicAbout() {
  const { isLoggedIn, dashboard } = useOutletContext();
  return <div className="hq-page hq-container hq-interior hq-about">
    <section className="hq-about-hero">
      <div><div className="hq-kicker"><span /> ABOUT HOSTELIQ</div><h1>Built for people.<br /><em>Powered by ideas.</em></h1><p>HostelIQ is an academic project designed to centralise hostel operations and make everyday student and management tasks easier to organise.</p><Link className="hq-button" to={isLoggedIn ? dashboard : "/register"}>{isLoggedIn ? "Go to dashboard" : "Get started"} <FaArrowRight /></Link></div>
      <div className="hq-about-photo"><img src="/images/h3.jpg" alt="Window-side hostel lounge with comfortable seating" /><span><FaBuilding /> Spaces built around students</span></div>
    </section>
    <section className="hq-about-mission"><div className="hq-kicker"><span /> OUR PROJECT</div><h2>Smart Hostel Management System with Intelligent Complaint Classification and Predictive Analytics</h2><p>Our aim is to combine existing hostel operations with planned data-driven complaint analysis and room vacancy forecasting, while keeping the experience simple for both residents and management.</p></section>
    <div className="hq-about-grid">
      <article className="hq-feature-card"><div className="hq-feature-body"><span className="hq-icon"><FaUserGraduate /></span><h2>For residents</h2><p>Browse hostel options, manage bookings, track fees and access personal records through one account.</p></div></article>
      <article className="hq-feature-card"><div className="hq-feature-body"><span className="hq-icon"><FaUsersCog /></span><h2>For management</h2><p>Manage room allocations, student records, fee tracking and staff details through a dedicated dashboard.</p></div></article>
      <article className="hq-feature-card"><div className="hq-feature-body"><span className="hq-icon"><FaLayerGroup /></span><h2>For smarter planning</h2><p>Explore a research roadmap that brings complaint classification and predictive analytics to hostel management.</p><Link className="hq-text-link" to="/smart-insights">Research roadmap <FaArrowRight /></Link></div></article>
    </div>
    <div className="hq-info-note"><FaShieldAlt /><div><strong>Distinct experiences for different roles</strong><p>The platform separates student and management workspaces.</p></div></div>
  </div>;
}
