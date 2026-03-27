import React from "react";
import { motion } from "framer-motion";

const values = [
  {
    icon: "✦",
    title: "Modern Bakış Açısı",
    desc: "Güncel teknik ve trendleri yakından takip ediyor, her hizmetimize yansıtıyoruz.",
  },
  {
    icon: "✦",
    title: "Hijyen & Güven",
    desc: "Uluslararası hijyen standartlarını titizlikle uyguluyoruz. Güvenli hissetmeniz bizim önceliğimiz.",
  },
  {
    icon: "✦",
    title: "Güzellik Bir Deneyimdir",
    desc: "Size sadece hizmet değil; kendinizi özel ve değerli hissedeceğiniz bir deneyim sunuyoruz.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.12 },
  }),
};

const Hakkımızda = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

        .hk-section {
          background: #f6f9f4;
          padding: 5.5rem 1.5rem;
          font-family: 'Jost', sans-serif;
          position: relative;
          overflow: hidden;
        }

        .hk-section::before {
          content: '';
          position: absolute;
          top: -160px; right: -160px;
          width: 520px; height: 520px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(107,155,92,0.07) 0%, transparent 65%);
          pointer-events: none;
        }

        /* ── Header ── */
        .hk-header {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
          z-index: 1;
        }

        .hk-eyebrow {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.72rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #6b9b5c;
          display: block;
          margin-bottom: 0.85rem;
        }

        .hk-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: clamp(2.2rem, 5vw, 3.4rem);
          color: #1e2a1a;
          line-height: 1.15;
          margin: 0 0 1rem;
        }

        .hk-title em {
          font-style: italic;
          color: #6b9b5c;
        }

        .hk-subtitle {
          font-weight: 300;
          font-size: 0.92rem;
          color: #6a7d65;
          max-width: 540px;
          margin: 0 auto;
          line-height: 1.85;
        }

        .hk-subtitle strong {
          font-weight: 500;
          color: #3d5e38;
        }

        .hk-line {
          width: 48px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #6b9b5c, transparent);
          margin: 1.3rem auto 0;
        }

        /* ── Main block ── */
        .hk-main {
          max-width: 1100px;
          margin: 0 auto 3.5rem;
          background: white;
          border: 1px solid rgba(107,155,92,0.16);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 8px 48px rgba(107,155,92,0.08), 0 2px 16px rgba(0,0,0,0.04);
          display: grid;
          grid-template-columns: 1fr 1fr;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 900px) {
          .hk-main { grid-template-columns: 1fr; }
          .hk-img-side { min-height: 320px; }
        }

        /* Left */
        .hk-text-side {
          padding: 3rem 3rem 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @media (max-width: 600px) {
          .hk-text-side { padding: 2rem 1.5rem; }
        }

        .hk-tag {
          display: inline-block;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #6b9b5c;
          border: 1px solid rgba(107,155,92,0.35);
          border-radius: 100px;
          padding: 0.3rem 0.9rem;
          margin-bottom: 1.4rem;
          width: fit-content;
        }

        .hk-block-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          color: #1e2a1a;
          margin: 0 0 1.2rem;
          line-height: 1.2;
        }

        .hk-block-title em {
          font-style: italic;
          color: #6b9b5c;
        }

        .hk-paragraphs {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          margin-bottom: 2rem;
        }

        .hk-paragraphs p {
          font-weight: 300;
          font-size: 0.88rem;
          color: #4a5e46;
          line-height: 1.85;
          margin: 0;
        }

        /* Mini cards */
        .hk-mini-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.9rem;
        }

        .hk-mini-card {
          background: #f2f7f0;
          border: 1px solid rgba(107,155,92,0.18);
          border-radius: 12px;
          padding: 1.1rem 1rem;
        }

        .hk-mini-card h4 {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1rem;
          color: #1e2a1a;
          margin: 0 0 0.35rem;
        }

        .hk-mini-card p {
          font-weight: 300;
          font-size: 0.78rem;
          color: #6a7d65;
          margin: 0;
          line-height: 1.6;
        }

        /* Right image */
        .hk-img-side {
          position: relative;
          min-height: 480px;
        }

        .hk-img-side img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hk-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(20,35,18,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
        }

        .hk-img-caption {
          position: absolute;
          bottom: 0; left: 0;
          padding: 2rem;
          color: white;
        }

        .hk-img-caption h3 {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.4rem;
          margin: 0 0 0.3rem;
          line-height: 1.2;
        }

        .hk-img-caption p {
          font-weight: 300;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.7);
          margin: 0;
        }

        /* ── Value cards ── */
        .hk-values {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.3rem;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .hk-values { grid-template-columns: 1fr; max-width: 420px; }
        }

        .hk-value-card {
          background: white;
          border: 1px solid rgba(107,155,92,0.15);
          border-radius: 16px;
          padding: 1.8rem 1.6rem;
          box-shadow: 0 2px 16px rgba(0,0,0,0.03);
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }

        .hk-value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(107,155,92,0.1);
          border-color: rgba(107,155,92,0.3);
        }

        .hk-value-icon {
          font-size: 0.7rem;
          color: #6b9b5c;
          letter-spacing: 0.15em;
          margin-bottom: 1rem;
          display: block;
        }

        .hk-value-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.2rem;
          color: #1e2a1a;
          margin: 0 0 0.6rem;
        }

        .hk-value-desc {
          font-weight: 300;
          font-size: 0.83rem;
          color: #6a7d65;
          line-height: 1.75;
          margin: 0;
        }
      `}</style>

      <section className="hk-section">

        {/* ── Başlık ── */}
        <motion.div
          className="hk-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="hk-eyebrow">Hilal Nihal Beauty</span>
          <h1 className="hk-title">
            Güzelliği ortaya çıkaran<br />
            <em>profesyonel dokunuşlar</em>
          </h1>
          <p className="hk-subtitle">
            Tekirdağ'da profesyonel bakım ve estetik hizmetlerini{" "}
            <strong>modern dokunuşlarla</strong> buluşturuyoruz.
          </p>
          <div className="hk-line" />
        </motion.div>

        {/* ── Ana blok ── */}
        <motion.div
          className="hk-main"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Sol metin */}
          <div className="hk-text-side">
            <span className="hk-tag">Hakkımızda</span>
            <h2 className="hk-block-title">
              Biz <em>Kimiz?</em>
            </h2>

            <div className="hk-paragraphs">
              <p>
                Hilal Nihal Beauty, Tekirdağ'da güzellik ve bakım alanında profesyonel hizmet sunmak amacıyla kurulmuştur.
              </p>
              <p>
                Adnan Menderes Üniversitesi Saç Bakımı ve Güzellik Hizmetleri mezunu iki kız kardeş olarak çıktığımız bu yolculukta markamızı oluşturduk.
              </p>
              <p>
                İlk günden itibaren hedefimiz; her müşterimizin kendini özel, değerli ve güzel hissetmesini sağlamak oldu.
              </p>
            </div>

            <div className="hk-mini-cards">
              <div className="hk-mini-card">
                <h4>Profesyonel Yaklaşım</h4>
                <p>Özenli ve güven veren hizmet sunuyoruz.</p>
              </div>
              <div className="hk-mini-card">
                <h4>Kişiye Özel Hizmet</h4>
                <p>Geniş hizmet yelpazemizle yanınızdayız.</p>
              </div>
            </div>
          </div>

          {/* Sağ görsel */}
          <motion.div
            className="hk-img-side"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img src="/register.png" alt="Hilal Nihal Beauty" />
            <div className="hk-img-overlay" />
            <div className="hk-img-caption">
              <h3>İki kız kardeş, tek bir tutku</h3>
              <p>Tekirdağ · Süleymanpaşa</p>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Değer kartları ── */}
        <div className="hk-values">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              className="hk-value-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <span className="hk-value-icon">✦ ✦ ✦</span>
              <h3 className="hk-value-title">{v.title}</h3>
              <p className="hk-value-desc">{v.desc}</p>
            </motion.div>
          ))}
        </div>

      </section>
    </>
  );
};

export default Hakkımızda;
