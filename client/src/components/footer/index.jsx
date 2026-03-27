import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Jost:wght@300;400;500&display=swap');

        .footer-root {
          background: #f6f9f4;
          font-family: 'Jost', sans-serif;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(107,155,92,0.2);
        }

        .footer-topbar {
          height: 2px;
          background: linear-gradient(90deg, transparent, #6b9b5c 30%, #c5d9bd 60%, #6b9b5c 80%, transparent);
        }

        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem 3rem;
          display: grid;
          grid-template-columns: 1.4fr 0.9fr 1fr 1.4fr;
          gap: 2.5rem;
        }

        @media (max-width: 1024px) {
          .footer-inner { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .footer-inner { grid-template-columns: 1fr; padding: 2.5rem 1.5rem 2rem; }
        }

        /* ── Brand ── */
        .footer-logo-wrap {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 1.1rem;
          text-decoration: none;
        }

        .footer-logo-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid rgba(107,155,92,0.35);
          background: white;
          box-shadow: 0 2px 12px rgba(107,155,92,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .footer-logo-circle img {
          width: 44px;
          height: 44px;
          object-fit: contain;
        }

        .footer-logo-name {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.25rem;
          color: #1e2a1a;
          line-height: 1.15;
        }

        .footer-logo-name span { color: #6b9b5c; }

        .footer-logo-sub {
          font-size: 0.6rem;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          color: #9ab890;
          display: block;
          margin-top: 2px;
        }

        .footer-brand-desc {
          font-size: 0.84rem;
          font-weight: 300;
          color: #6a7d65;
          line-height: 1.85;
          margin-bottom: 1.4rem;
        }

        .footer-social {
          display: flex;
          gap: 0.6rem;
        }

        .footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(107,155,92,0.3);
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 1px 6px rgba(0,0,0,0.05);
        }

        .footer-social-btn:hover {
          background: #f0f7ed;
          border-color: #6b9b5c;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(107,155,92,0.15);
        }

        /* ── Column headings ── */
        .footer-col-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.05rem;
          color: #1e2a1a;
          margin: 0 0 1.1rem;
          padding-bottom: 0.65rem;
          border-bottom: 1px solid rgba(107,155,92,0.2);
          letter-spacing: 0.03em;
        }

        /* ── Nav links ── */
        .footer-links {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-links a {
          font-size: 0.84rem;
          font-weight: 300;
          color: #5a7055;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          transition: color 0.25s, gap 0.25s;
        }

        .footer-links a::before {
          content: '→';
          font-size: 0.68rem;
          color: #6b9b5c;
          opacity: 0;
          transition: opacity 0.25s;
        }

        .footer-links a:hover { color: #2e5c28; gap: 0.55rem; }
        .footer-links a:hover::before { opacity: 1; }

        /* ── Contact ── */
        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
        }

        .footer-contact-icon {
          font-size: 0.85rem;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .footer-contact-text {
          font-size: 0.83rem;
          font-weight: 300;
          color: #5a7055;
          line-height: 1.65;
        }

        .footer-contact-link {
          color: #3d7a35;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }
        .footer-contact-link:hover { color: #2a5c24; }

        /* ── Map ── */
        .footer-map-wrap {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(107,155,92,0.2);
          box-shadow: 0 2px 16px rgba(0,0,0,0.06);
        }

        .footer-map-wrap iframe {
          display: block;
          width: 100%;
          height: 220px;
          border: none;
        }

        /* ── Bottom bar ── */
        .footer-bottom {
          border-top: 1px solid rgba(107,155,92,0.15);
          background: rgba(255,255,255,0.6);
          padding: 1rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .footer-bottom-copy {
          font-size: 0.78rem;
          font-weight: 300;
          color: #8aaa84;
        }

        .footer-bottom-copy strong {
          font-weight: 500;
          color: #5a8050;
        }

        .footer-bottom-tag {
          font-family: 'Cormorant Garamond', serif;
          font-style: italic;
          font-size: 0.85rem;
          color: #9ab890;
        }
      `}</style>

      <div className="footer-topbar" />

      <footer className="footer-root">
        <div className="footer-inner">

          {/* ── Marka ── */}
          <div>
            <Link to="/" className="footer-logo-wrap">
              <div className="footer-logo-circle">
                <img
                  src="/ChatGPT Image Mar 17, 2026, 03_05_43 PM.png"
                  alt="Hilal Nihal Beauty Logo"
                />
              </div>
              <div>
                <span className="footer-logo-name">
                  Hilal Nihal <span>Beauty</span>
                </span>
                <span className="footer-logo-sub">Güzellik & Estetik</span>
              </div>
            </Link>

            <p className="footer-brand-desc">
              Güzelliğinize profesyonel dokunuşlar katıyor, kendinizi en iyi hissetmenizi sağlıyoruz.
            </p>

            <div className="footer-social">
              <a href="#" className="footer-social-btn" aria-label="Instagram">📸</a>
              <a href="#" className="footer-social-btn" aria-label="WhatsApp">💬</a>
              <a href="#" className="footer-social-btn" aria-label="Facebook">📘</a>
            </div>
          </div>

          {/* ── Sayfalar ── */}
          <div>
            <h3 className="footer-col-title">Sayfalar</h3>
            <ul className="footer-links">
              <li><Link to="/">Ana Sayfa</Link></li>
              <li><Link to="/hizmetler">Hizmetler</Link></li>
              <li><Link to="/galeri">Galeri</Link></li>
              <li><Link to="/yorumlar">Yorumlar</Link></li>
              <li><Link to="/hakkımızda">Hakkımızda</Link></li>
              <li><Link to="/contact">Randevu Al</Link></li>
            </ul>
          </div>

          {/* ── İletişim ── */}
          <div>
            <h3 className="footer-col-title">İletişim</h3>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">📍</span>
              <span className="footer-contact-text">
                100. Yıl, Kayahan Açar Sk. No:9<br />
                Süleymanpaşa / Tekirdağ
              </span>
            </div>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">📞</span>
              <span className="footer-contact-text">
                <a href="tel:05518794393" className="footer-contact-link">0551 879 43 93</a>
              </span>
            </div>

            <div className="footer-contact-item">
              <span className="footer-contact-icon">🕐</span>
              <span className="footer-contact-text">
                Pzt, Çar–Paz arası açık<br />
                <strong style={{color:'#c07070'}}>Salı kapalı</strong>
              </span>
            </div>
          </div>

          {/* ── Harita ── */}
          <div>
            <h3 className="footer-col-title">Konum</h3>
            <div className="footer-map-wrap">
              <iframe
                src="https://www.google.com/maps?q=100.+Yıl+Kayahan+Açar+Sk.+No:9+Süleymanpaşa+Tekirdağ&output=embed"
                loading="lazy"
                title="Hilal Nihal Beauty Konum"
                allowFullScreen
              />
            </div>
          </div>

        </div>

        {/* ── Alt bar ── */}
        <div className="footer-bottom">
          <p className="footer-bottom-copy">
            © {new Date().getFullYear()} <strong>Hilal Nihal Beauty</strong> — Tüm hakları saklıdır.
          </p>
          <p className="footer-bottom-tag">Güzellik bir sanattır.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
