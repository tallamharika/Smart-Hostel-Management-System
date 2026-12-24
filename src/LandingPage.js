import React, { useEffect, useRef, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { FaArrowRight, FaBed, FaCalendarCheck, FaChartLine, FaChevronRight, FaPause, FaPlay, FaUsers, FaWallet, FaLayerGroup } from "react-icons/fa";

function HostelVideo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) video.play().catch(() => {});
    const handleChange = event => { if (event.matches) video.pause(); };
    reduced.addEventListener?.("change", handleChange);
    return () => reduced.removeEventListener?.("change", handleChange);
  }, []);
  const toggle = () => {
    const video = ref.current;
    if (video.paused) video.play().catch(() => {}); else video.pause();
  };
  return <div className="hq-video-frame">
    <video ref={ref} muted loop playsInline preload="metadata" poster="/images/h3.jpg" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="Motion montage of hostel common areas and resident rooms">
      <source src="/media/hostel-motion.mp4" type="video/mp4" />
    </video>
    <div className="hq-video-shade" />
    <div className="hq-video-top"><span className="hq-live-dot" /> A LOOK AT HOSTEL LIFE</div>
    <div className="hq-video-bottom">
      <div><span>HOSTEL SPACES</span><strong>Room to live. Space to grow.</strong></div>
      <button type="button" className="hq-play-toggle" onClick={toggle} aria-label={playing ? "Pause hostel video" : "Play hostel video"} title={playing ? "Pause video" : "Play video"}>{playing ? <FaPause /> : <FaPlay />}</button>
    </div>
  </div>;
}

export default function LandingPage() {
  const { isLoggedIn, dashboard } = useOutletContext();
  return <div className="hq-home hq-page">
    <section className="hq-hero hq-container">
      <div className="hq-hero-copy">
        <div className="hq-kicker"><span /> THE FUTURE OF HOSTEL MANAGEMENT</div>
        <h1>Hostel life.<br /> <em>Intelligently<br className="hq-desktop-break" /> connected.</em></h1>
        <p>A unified digital platform for residents and hostel administrators. Find rooms, manage bookings, track fees and plan smarter — all from one workspace.</p>
        <div className="hq-actions">
          <Link to={isLoggedIn ? dashboard : "/register"} className="hq-button">{isLoggedIn ? "Open dashboard" : "Get started"} <FaArrowRight /></Link>
          <Link to="/features" className="hq-outline-button">Explore features <FaChevronRight /></Link>
        </div>
        <div className="hq-hero-meta"><div><FaBed /><span>Room management</span></div><div><FaUsers /><span>Student services</span></div><div><FaChartLine /><span>Smart planning</span></div></div>
      </div>
      <HostelVideo />
    </section>

    <section className="hq-container hq-platform">
      <div className="hq-section-title"><h2>One platform. <em>Everyday essentials.</em></h2><Link className="hq-text-link" to="/features">View all features <FaArrowRight /></Link></div>
      <div className="hq-summary-grid">
        <Link to="/features" className="hq-summary-card"><span className="hq-icon"><FaCalendarCheck /></span><div><h3>Rooms & bookings</h3><p>Find accommodation and organise allocations.</p></div><FaChevronRight className="hq-card-arrow" /></Link>
        <Link to="/features" className="hq-summary-card"><span className="hq-icon"><FaWallet /></span><div><h3>Fees & records</h3><p>Keep student and hostel records organised.</p></div><FaChevronRight className="hq-card-arrow" /></Link>
        <Link to="/smart-insights" className="hq-summary-card hq-accent-card"><span className="hq-icon"><FaChartLine /></span><div><h3>Intelligent insights</h3><p>Explore the planned machine learning modules.</p></div><FaChevronRight className="hq-card-arrow" /></Link>
      </div>
      <div className="hq-home-note"><FaLayerGroup /><span>Designed for student residents and hostel administration.</span><Link to="/about">About the project <FaArrowRight /></Link></div>
    </section>
  </div>;
}
