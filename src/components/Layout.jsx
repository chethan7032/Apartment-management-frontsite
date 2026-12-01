import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { CONFIG } from "../config";

export default function Layout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const nav = [
    ["About", "/about"],
    ["Features", "/features"],
    ["Who it is for", "/for-pg-hostels"],
    ["Resident portal", "/resident-portal"],
    ["Pricing", "/pricing"],
    ["Services", "/services"],
  ];

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Stayflow home">
            <i aria-hidden="true">
              <img src="/assets/stayflow-mark.svg" alt="" />
            </i>
            Stayflow
          </Link>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="links"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="links" className={`links${open ? " open" : ""}`}>
            {nav.map(([label, to]) => (
              <NavLink key={to} to={to}>
                {label}
              </NavLink>
            ))}
            {CONFIG.appUrl && <a href={CONFIG.appUrl}>Sign in</a>}
            <Link className="btn primary" to="/demo">
              Book a demo
            </Link>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="Stayflow home">
              <i aria-hidden="true">
                <img src="/assets/stayflow-mark.svg" alt="" />
              </i>
              Stayflow
            </Link>
            <p style={{ marginTop: "12px" }}>
              One reliable place for rooms, residents, rent and everyday property operations.
            </p>
          </div>
          <div className="footer-links">
            <strong>Explore</strong>
            <Link to="/about">About us</Link>
            <Link to="/features">Features</Link>
            <Link to="/for-pg-hostels">Who it is for</Link>
            <Link to="/pricing">Pricing</Link>
          </div>
          <div className="footer-links">
            <strong>Support</strong>
            <Link to="/services">Setup services</Link>
            <Link to="/faq">FAQs</Link>
            <Link to="/demo">Book a demo</Link>
            {CONFIG.appUrl && <a href={CONFIG.appUrl}>Sign in</a>}
          </div>
          <div className="footer-note">
            <strong>Built for responsible operations</strong>
            <p>Tenant documents stay private, with access limited by role and property.</p>
          </div>
        </div>
        <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Stayflow</span><span>PG · Hostel · Co-living · Apartments</span></div>
      </footer>
    </>
  );
}
