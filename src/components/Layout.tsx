import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Atom, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="brand" onClick={close}>
          <span className="brand-mark"><Atom size={21} /></span>
          <span>SCIENCE<span className="brand-dot">.</span><small>OLYMPIAD EXPLORER</small></span>
        </Link>
        <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/programs" onClick={close}>Collections</NavLink>
          <NavLink to="/events" onClick={close}>Events</NavLink>
          <NavLink to="/compare" onClick={close}>Compare</NavLink>
          <NavLink to="/resources" onClick={close}>Resources</NavLink>
          <Link className="nav-cta" to="/events" onClick={close}>Explore events <ArrowUpRight size={15}/></Link>
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="footer-brand"><Atom size={20}/><span>SCIENCE OLYMPIAD EXPLORER</span></div>
        <p>An educational event-information prototype based on two supplied rule collections.</p>
        <div className="footer-bottom"><span>Source editions: 2026 and 2027</span><span>Independent project · Not an official organizational website</span></div>
      </footer>
    </div>
  );
}
