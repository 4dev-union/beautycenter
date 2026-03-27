import React from "react";

const features = [
  {
    id: 1,
    title: "Deneyimli Uzman Kadro",
    desc: "Alanında deneyimli ekibimizle, size en kaliteli ve güvenilir hizmeti sunuyoruz.",
    icon: "👥",
    badge: "Profesyonel Ekip",
    accent: "#2e7d26",
    cardBg: "#dff0db",
    iconBg: "rgba(46,125,38,0.15)",
    borderColor: "rgba(46,125,38,0.25)",
  },
  {
    id: 2,
    title: "Hızlı & Kolay Randevu",
    desc: "Online sistemimiz sayesinde istediğiniz zaman hızlıca randevunuzu oluşturabilirsiniz.",
    icon: "📅",
    badge: "7/24 Erişim",
    accent: "#1a5f80",
    cardBg: "#d9ecf5",
    iconBg: "rgba(26,95,128,0.15)",
    borderColor: "rgba(26,95,128,0.25)",
  },
  {
    id: 3,
    title: "Üst Düzey Hijyen ve Güvenlik",
    desc: "Tüm işlemlerimizde uluslararası hijyen ve güvenlik standartlarını titizlikle uyguluyoruz.",
    icon: "🛡️",
    badge: "Güvenli Hizmet",
    accent: "#6a3d8f",
    cardBg: "#ece4f5",
    iconBg: "rgba(106,61,143,0.15)",
    borderColor: "rgba(106,61,143,0.25)",
  },
];

const Tercih = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap');

        .tercih-section {
          padding: 6rem 1.5rem;
          background: #f4f7f2;
          position: relative;
          overflow: hidden;
        }

        .tercih-header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .tercih-eyebrow {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.72rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #6b9b5c;
          margin-bottom: 0.8rem;
          display: block;
        }

        .tercih-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: clamp(2rem, 4vw, 3rem);
          color: #1e2a1a;
          line-height: 1.15;
          margin: 0;
        }

        .tercih-title em {
          font-style: italic;
          color: #6b9b5c;
        }

        .tercih-subtitle {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.95rem;
          color: #666;
          margin-top: 0.8rem;
        }

        .tercih-line {
          width: 48px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #6b9b5c, transparent);
          margin: 1.2rem auto 0;
        }

        .tercih-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        @media (max-width: 768px) {
          .tercih-grid { grid-template-columns: 1fr; max-width: 420px; }
        }

        .tercih-card {
          border-radius: 18px;
          padding: 2.2rem 2rem;
          position: relative;
          overflow: hidden;
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s ease;
          cursor: default;
        }

        .tercih-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 24px 50px rgba(0,0,0,0.12);
        }

        .tercih-card-num {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3.5rem;
          font-weight: 300;
          position: absolute;
          top: 1rem; right: 1.5rem;
          line-height: 1;
          user-select: none;
          opacity: 0.2;
        }

        .tercih-icon {
          width: 54px;
          height: 54px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          margin-bottom: 1.4rem;
          transition: transform 0.35s ease;
        }

        .tercih-card:hover .tercih-icon {
          transform: scale(1.08);
        }

        .tercih-card-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.3rem;
          margin: 0 0 0.65rem;
          line-height: 1.3;
          color: #111827;
        }

        .tercih-card-desc {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.875rem;
          line-height: 1.75;
          margin: 0 0 1.4rem;
          color: #374151;
        }

        .tercih-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-family: 'Jost', sans-serif;
          font-weight: 500;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border-radius: 100px;
          padding: 0.35rem 0.9rem;
          background: rgba(255,255,255,0.75);
        }

        .tercih-badge-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          flex-shrink: 0;
        }
      `}</style>

      <section className="tercih-section">
        <div className="tercih-header">
          <span className="tercih-eyebrow">Farkımız</span>
          <h2 className="tercih-title">
            Neden Bizi <em>Tercih Etmelisiniz?</em>
          </h2>
          <p className="tercih-subtitle">Kalite, güven ve profesyonelliği bir araya getiriyoruz.</p>
          <div className="tercih-line" />
        </div>

        <div className="tercih-grid">
          {features.map((item) => (
            <div
              key={item.id}
              className="tercih-card"
              style={{
                background: item.cardBg,
                border: `1px solid ${item.borderColor}`,
              }}
            >
              <span className="tercih-card-num" style={{ color: item.accent }}>
                0{item.id}
              </span>
              <div className="tercih-icon" style={{ background: item.iconBg }}>
                {item.icon}
              </div>
              <h3 className="tercih-card-title">{item.title}</h3>
              <p className="tercih-card-desc">{item.desc}</p>
              <span
                className="tercih-badge"
                style={{ color: item.accent, border: `1px solid ${item.borderColor}` }}
              >
                <span className="tercih-badge-dot" style={{ background: item.accent }} />
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Tercih;
