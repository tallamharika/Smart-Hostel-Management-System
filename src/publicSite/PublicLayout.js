import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FaBuilding, FaArrowRight, FaBars, FaTimes } from "react-icons/fa";
import "../landing.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/smart-insights", label: "Smart Insights" },
  { to: "/about", label: "About" }
];

export function Brand() {
  return <Link to="/" className="hq-brand" aria-label="HostelIQ home">
    <span className="hq-brand-symbol"><FaBuilding aria-hidden="true" /></span>
    <span>Hostel<span>IQ</span><small>SMART HOSTEL MANAGEMENT</small></span>
  </Link>;
}

export default function PublicLayout({ isLoggedIn, role, setIsLoggedIn, setRole }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dashboard = role === "management" ? "/dashboard" : "/customer-dashboard";
  const pageTitle = links.find(link => link.to === location.pathname)?.label || "Home";

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
    const previousTitle = document.title;
    document.title = pageTitle + " | HostelIQ";
    return () => { document.title = previousTitle; };
  }, [location.pathname, pageTitle]);

  const logout = () => {
    ["token", "role", "userId"].forEach(key => localStorage.removeItem(key));
    setIsLoggedIn(false);
    setRole(null);
    navigate("/login");
  };

  return <div className="hq-site">
    <a href="#main-content" className="hq-skip">Skip to content</a>
    <header className="hq-header">
      <div className="hq-nav hq-container">
        <Brand />
        <button className="hq-menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="hq-navigation" onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <div id="hq-navigation" className={"hq-navigation" + (menuOpen ? " hq-open" : "")}>
          <nav aria-label="Main navigation">
            {links.map(link => <NavLink key={link.to} to={link.to} end={link.to === "/"} onClick={() => setMenuOpen(false)}>{link.label}</NavLink>)}
          </nav>
          <div className="hq-nav-actions">
            {isLoggedIn ? <><button className="hq-quiet-btn" onClick={logout}>Log out</button><Link className="hq-button hq-small" to={dashboard}>Dashboard <FaArrowRight /></Link></>
              : <><Link className="hq-login" to="/login">Log in</Link><Link className="hq-button hq-small" to="/register">Register <FaArrowRight /></Link></>}
          </div>
        </div>
      </div>
    </header>
    <main id="main-content" className="hq-main" tabIndex="-1">
      <Outlet context={{ isLoggedIn, dashboard }} />
    </main>
    <footer className="hq-footer">
      <div className="hq-container hq-footer-inner">
        <div><Brand /><p>Better living. Better hostel operations.</p></div>
        <nav aria-label="Footer navigation">{links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}</nav>
        <span className="hq-copyright">© {new Date().getFullYear()} HostelIQ</span>
      </div>
    </footer>
  </div>;
}
