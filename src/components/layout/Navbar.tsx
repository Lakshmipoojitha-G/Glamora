
import { useState } from "react";
import {  Menu, UserRound, LogOut, Gift, Sparkles } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";

export function GlamoraLogo() {
  return (
    <Link to="/" className="brand" aria-label="Glamora home">
      <span className="brand-symbol">
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path
            d="M31 31C17 7 4 19 17 31C5 43 18 56 31 34"
            fill="white"
          />
          <path
            d="M33 31C47 7 60 19 47 31C59 43 46 56 33 34"
            fill="white"
            opacity=".8"
          />
          <path
            d="M32 20C24 29 25 38 32 45C39 38 40 29 32 20Z"
            fill="#FFE8A8"
          />
          <path
            d="M32 25V42"
            stroke="#D96DAA"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9 8L11 14L17 16L11 18L9 24L7 18L1 16L7 14Z"
            fill="#FFE8A8"
          />
          <path
            d="M53 39L55 44L60 46L55 48L53 53L51 48L46 46L51 44Z"
            fill="#FFE8A8"
          />
        </svg>
      </span>

      <span className="brand-wordmark">
        glamora<span>.</span>
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, openAuth, logout } = useAuth();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <GlamoraLogo />
      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
        <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
        {user && <><NavLink to="/characters" onClick={closeMenu}>Characters</NavLink>
        <NavLink to="/explore" onClick={closeMenu}>Explore</NavLink>
        <NavLink to="/fashion" onClick={closeMenu}>Fashion Closet</NavLink>
        <NavLink to="/mystery-box" onClick={closeMenu} className="nav-mystery"><Gift size={15}/> Mystery Box</NavLink></>}
      </nav>
      <div className="nav-account">
        {user ? <><span className="nav-greeting">Hi, {user.name.split(" ")[0]}</span><button className="nav-cta" onClick={logout}>Sign out <LogOut size={16}/></button></> : <button className="nav-cta" onClick={() => openAuth("login")}><UserRound size={16}/> Sign in</button>}
        {user && <Link to="/characters?studio=Character%20Studio" className="nav-cta nav-style">Start Styling <Sparkles size={16}/></Link>}
        {!user && <button className="nav-cta" onClick={() => openAuth("register")}>Create account <Sparkles size={16}/></button>}
      </div>
      <button className="mobile-menu" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><Menu size={25}/></button>
    </header>
  );
}
