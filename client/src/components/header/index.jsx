import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { to: '/', label: 'Ana Sayfa' },
    { to: '/hizmetler', label: 'Hizmetler' },
    { to: '/yorumlar', label: 'Yorumlar' },
    { to: '/hakkımızda', label: 'Hakkımızda' },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        .hnb-header {
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid transparent;
        }

        .hnb-header.scrolled {
          background: rgba(255, 255, 255, 0.97);
          border-bottom-color: rgba(134, 164, 124, 0.2);
          box-shadow: 0 4px 30px rgba(0,0,0,0.04);
        }

        .hnb-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
          transition: height 0.4s ease;
        }

        .hnb-header.scrolled .hnb-inner {
          height: 68px;
        }

        /* Logo */
        .hnb-logo {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          text-decoration: none;
          flex-shrink: 0;
        }

        .hnb-logo-img-wrap {
          position: relative;
          width: 52px;
          height: 52px;
          transition: transform 0.4s ease;
        }

        .hnb-logo:hover .hnb-logo-img-wrap {
          transform: scale(1.05) rotate(-2deg);
        }

        .hnb-logo-img-wrap::before {
          content: '';
          position: absolute;
          inset: -3px;
          border-radius: 50%;
          background: conic-gradient(from 180deg, #86a47c, #c5d9bd, #86a47c);
          opacity: 0;
          transition: opacity 0.4s ease;
          animation: spin 6s linear infinite;
        }

        .hnb-logo:hover .hnb-logo-img-wrap::before {
          opacity: 1;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .hnb-logo-img-wrap::after {
          content: '';
          position: absolute;
          inset: 1px;
          border-radius: 50%;
          background: white;
          z-index: 1;
        }

        .hnb-logo img {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 50%;
        }

        .hnb-logo-text {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .hnb-logo-name {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.35rem;
          color: #2c2c2c;
          letter-spacing: 0.04em;
          line-height: 1.1;
        }

        .hnb-logo-name span {
          color: #6b9b5c;
        }

        .hnb-logo-sub {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.62rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #aaa;
          margin-top: 1px;
        }

        /* Nav */
        .hnb-nav {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .hnb-nav-link {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.82rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #555;
          text-decoration: none;
          padding: 0.5rem 0.9rem;
          position: relative;
          transition: color 0.3s ease;
        }

        .hnb-nav-link::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          width: 0;
          height: 1px;
          background: #6b9b5c;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          transform: translateX(-50%);
        }

        .hnb-nav-link:hover,
        .hnb-nav-link.active {
          color: #3d6b35;
        }

        .hnb-nav-link:hover::after,
        .hnb-nav-link.active::after {
          width: calc(100% - 1.8rem);
        }

        /* Divider */
        .hnb-divider {
          width: 1px;
          height: 22px;
          background: linear-gradient(to bottom, transparent, #d0dfc9, transparent);
          margin: 0 0.5rem;
        }

        /* Buttons */
        .hnb-actions {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .hnb-btn-ghost {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.8rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b9b5c;
          text-decoration: none;
          padding: 0.55rem 1.2rem;
          border: 1px solid rgba(107, 155, 92, 0.4);
          border-radius: 2px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .hnb-btn-ghost::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #6b9b5c;
          transform: translateY(100%);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hnb-btn-ghost:hover {
          color: white;
          border-color: #6b9b5c;
        }

        .hnb-btn-ghost:hover::before {
          transform: translateY(0);
        }

        .hnb-btn-ghost span {
          position: relative;
          z-index: 1;
        }

        .hnb-btn-solid {
          font-family: 'Jost', sans-serif;
          font-weight: 500;
          font-size: 0.8rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: white;
          text-decoration: none;
          padding: 0.55rem 1.4rem;
          background: linear-gradient(135deg, #6b9b5c, #4d7a40);
          border: 1px solid #5a8a4b;
          border-radius: 2px;
          transition: all 0.3s ease;
          box-shadow: 0 2px 12px rgba(107, 155, 92, 0.25);
          position: relative;
          overflow: hidden;
        }

        .hnb-btn-solid::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #7aab6b, #5d8a50);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .hnb-btn-solid:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px rgba(107, 155, 92, 0.35);
        }

        .hnb-btn-solid:hover::after {
          opacity: 1;
        }

        .hnb-btn-solid span {
          position: relative;
          z-index: 1;
        }

        /* Accent line at very top */
        .hnb-topbar {
          height: 2px;
          background: linear-gradient(90deg, transparent 0%, #86a47c 30%, #c5d9bd 60%, #86a47c 80%, transparent 100%);
        }

        /* Mobile toggle */
        .hnb-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 0.4rem;
          background: none;
          border: none;
        }

        .hnb-hamburger span {
          display: block;
          width: 24px;
          height: 1.5px;
          background: #3d6b35;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .hnb-hamburger.open span:nth-child(1) {
          transform: translateY(6.5px) rotate(45deg);
        }
        .hnb-hamburger.open span:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .hnb-hamburger.open span:nth-child(3) {
          transform: translateY(-6.5px) rotate(-45deg);
        }

        /* Mobile menu */
        .hnb-mobile-menu {
          display: none;
          position: fixed;
          top: 82px;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(134, 164, 124, 0.2);
          padding: 1.5rem 2rem 2rem;
          flex-direction: column;
          gap: 0;
          transform: translateY(-8px);
          opacity: 0;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 99;
        }

        .hnb-mobile-menu.open {
          transform: translateY(0);
          opacity: 1;
        }

        .hnb-mobile-link {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.9rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #444;
          text-decoration: none;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          transition: color 0.2s ease, padding-left 0.2s ease;
        }

        .hnb-mobile-link:hover {
          color: #3d6b35;
          padding-left: 0.5rem;
        }

        .hnb-mobile-actions {
          display: flex;
          gap: 0.8rem;
          margin-top: 1.5rem;
        }

        .hnb-mobile-actions a {
          flex: 1;
          text-align: center;
        }

        @media (max-width: 900px) {
          .hnb-nav, .hnb-actions {
            display: none !important;
          }
          .hnb-hamburger {
            display: flex;
          }
          .hnb-mobile-menu {
            display: flex;
          }
        }
      `}</style>

      <div className="hnb-topbar" />

      <header className={`hnb-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="hnb-inner">

          {/* Logo */}
          <Link to="/" className="hnb-logo">
            <div className="hnb-logo-img-wrap">
              <img
                src="/ChatGPT Image Mar 17, 2026, 03_05_43 PM.png"
                alt="Hilal Nihal Beauty Logo"
              />
            </div>
            <div className="hnb-logo-text">
              <span className="hnb-logo-name">
                Hilal Nihal <span>Beauty</span>
              </span>
              <span className="hnb-logo-sub">Güzellik & Estetik</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hnb-nav">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`hnb-nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hnb-actions">
            <div className="hnb-divider" />
            <Link to="/login" className="hnb-btn-ghost">
              <span>Giriş Yap</span>
            </Link>
            <Link to="/register" className="hnb-btn-solid">
              <span>Kayıt Ol</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`hnb-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menüyü aç/kapat"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`hnb-mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="hnb-mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
        <div className="hnb-mobile-actions">
          <Link to="/login" className="hnb-btn-ghost" onClick={() => setMenuOpen(false)}>
            <span>Giriş Yap</span>
          </Link>
          <Link to="/register" className="hnb-btn-solid" onClick={() => setMenuOpen(false)}>
            <span>Kayıt Ol</span>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Header
