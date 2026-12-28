import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { CONFIG } from "../config";

const NAV = [
  ["Features", "/features"],
  ["Who it is for", "/for-pg-hostels"],
  ["Resident portal", "/resident-portal"],
  ["Pricing", "/pricing"],
  ["Setup", "/services"],
];

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Stayflow home">
      <img src="/assets/stayflow-mark.svg" alt="" width="34" height="34" />
      Stayflow
    </Link>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap">
          <Brand />
          <button className="menu-btn" type="button" aria-expanded={open} aria-controls="links" onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
          <nav id="links" className={`links${open ? " open" : ""}`} aria-label="Main">
            {NAV.map(([label, to]) => <NavLink key={to} to={to}>{label}</NavLink>)}
            <a href={CONFIG.appUrl}>Sign in</a>
            <Link className="btn primary" to="/demo">Book a free demo</Link>
          </nav>
        </div>
      </header>
      <main id="main"><Outlet /></main>
      <footer>
        <div className="wrap footer-grid">
          <div>
            <Brand />
            <p>Software for running PGs, hostels, co-living homes and apartments in India.</p>
          </div>
          <nav aria-label="Product">
            <strong>Product</strong>
            {NAV.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          </nav>
          <nav aria-label="Company">
            <strong>Company</strong>
            <Link to="/about">About us</Link>
            <Link to="/faq">Questions</Link>
            <Link to="/demo">Book a free demo</Link>
            <a href={CONFIG.appUrl}>Sign in</a>
            <a href="/privacy">Privacy policy</a>
            <a href="/delete-account">Delete an account</a>
          </nav>
          <div>
            <strong>Contact</strong>
            <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
          </div>
        </div>
        <div className="wrap footer-bottom">© {new Date().getFullYear()} Stayflow</div>
      </footer>
    </>
  );
}
