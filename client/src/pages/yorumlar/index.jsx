import React from "react";
import { motion } from "framer-motion";

const comments = [
  {
    id: 1,
    name: "Ayşe K.",
    service: "Cilt Bakımı",
    text: "Gerçekten çok memnun kaldım. Hem ilgileri hem de profesyonellikleri harikaydı. Kendimi çok rahat ve özel hissettim.",
  },
  {
    id: 2,
    name: "Zeynep T.",
    service: "Lazer Epilasyon",
    text: "Salon çok temiz ve düzenliydi. İşlem öncesi her şeyi detaylıca anlattılar. Gönül rahatlığıyla tavsiye ederim.",
  },
  {
    id: 3,
    name: "Elif D.",
    service: "Makyaj Hizmeti",
    text: "Özel günüm için makyaj yaptırdım ve sonuç muhteşemdi. Tam istediğim gibi doğal ama etkileyici bir görünüm oldu.",
  },
  {
    id: 4,
    name: "Merve A.",
    service: "Saç Bakımı",
    text: "İlk andan itibaren çok sıcak ve samimi bir ortam vardı. Hizmet kalitesi gerçekten çok iyi, tekrar geleceğim.",
  },
  {
    id: 5,
    name: "Seda Y.",
    service: "Kaş & Kirpik",
    text: "Detaylara verdikleri önem gerçekten fark yaratıyor. Hem hijyen hem de uygulama kalitesi açısından çok başarılılar.",
  },
  {
    id: 6,
    name: "Buse Ç.",
    service: "Genel Deneyim",
    text: "Hilal Nihal Beauty'de aldığım hizmetten çok memnun kaldım. Profesyonel ekipleri sayesinde kendimi çok güvende hissettim.",
  },
];

const stats = [
  { value: "4.9", label: "Ortalama Memnuniyet" },
  { value: "500+", label: "Mutlu Müşteri" },
  { value: "10+", label: "Yıllık Deneyim" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const Yorumlar = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Jost:wght@300;400;500&display=swap');

        .yor-section {
          background: #f6f9f4;
          padding: 5.5rem 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .yor-section::before {
          content: '';
          position: absolute;
          top: -160px; right: -160px;
          width: 480px; height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(107,155,92,0.07) 0%, transparent 65%);
          pointer-events: none;
        }

        .yor-section::after {
          content: '';
          position: absolute;
          bottom: -120px; left: -120px;
          width: 360px; height: 360px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(107,155,92,0.05) 0%, transparent 65%);
          pointer-events: none;
        }

        /* Header */
        .yor-header {
          text-align: center;
          margin-bottom: 3.5rem;
          position: relative;
          z-index: 1;
        }

        .yor-eyebrow {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.72rem;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #6b9b5c;
          display: block;
          margin-bottom: 0.8rem;
        }

        .yor-title {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: clamp(2rem, 4vw, 3rem);
          color: #1e2a1a;
          margin: 0 0 0.8rem;
          line-height: 1.15;
        }

        .yor-title em {
          font-style: italic;
          color: #6b9b5c;
        }

        .yor-subtitle {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.9rem;
          color: #6a7d65;
          max-width: 520px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .yor-line {
          width: 48px;
          height: 1px;
          background: linear-gradient(90deg, transparent, #6b9b5c, transparent);
          margin: 1.2rem auto 0;
        }

        /* Stats */
        .yor-stats {
          max-width: 720px;
          margin: 0 auto 3.5rem;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 600px) {
          .yor-stats { grid-template-columns: 1fr; max-width: 280px; }
        }

        .yor-stat {
          background: white;
          border: 1px solid rgba(107,155,92,0.18);
          border-radius: 14px;
          padding: 1.6rem 1rem;
          text-align: center;
          box-shadow: 0 2px 16px rgba(107,155,92,0.06);
        }

        .yor-stat-value {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 2.4rem;
          color: #3d7a35;
          line-height: 1;
          display: block;
          margin-bottom: 0.4rem;
        }

        .yor-stat-label {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.78rem;
          color: #6a7d65;
          letter-spacing: 0.04em;
        }

        /* Cards grid */
        .yor-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.4rem;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .yor-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .yor-grid { grid-template-columns: 1fr; }
        }

        /* Card */
        .yor-card {
          background: white;
          border: 1px solid rgba(107,155,92,0.14);
          border-radius: 16px;
          padding: 1.8rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s ease;
          box-shadow: 0 2px 16px rgba(0,0,0,0.04);
          position: relative;
          overflow: hidden;
        }

        .yor-card::before {
          content: '"';
          font-family: 'Cormorant Garamond', serif;
          font-size: 7rem;
          line-height: 1;
          color: rgba(107,155,92,0.07);
          position: absolute;
          top: -0.5rem;
          right: 1rem;
          pointer-events: none;
        }

        .yor-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 40px rgba(107,155,92,0.1), 0 4px 12px rgba(0,0,0,0.04);
          border-color: rgba(107,155,92,0.28);
        }

        /* Stars */
        .yor-stars {
          display: flex;
          gap: 2px;
          color: #f5a623;
          font-size: 0.9rem;
        }

        /* Text */
        .yor-text {
          font-family: 'Jost', sans-serif;
          font-weight: 300;
          font-size: 0.875rem;
          color: #374151;
          line-height: 1.85;
          flex: 1;
          font-style: italic;
        }

        /* Author */
        .yor-author {
          border-top: 1px solid rgba(107,155,92,0.12);
          padding-top: 0.9rem;
        }

        .yor-author-name {
          font-family: 'Cormorant Garamond', serif;
          font-weight: 600;
          font-size: 1.05rem;
          color: #1e2a1a;
          line-height: 1.2;
        }

        .yor-author-service {
          font-family: 'Jost', sans-serif;
          font-weight: 400;
          font-size: 0.73rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #6b9b5c;
          margin-top: 2px;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .yor-author-service::before {
          content: '';
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #6b9b5c;
          flex-shrink: 0;
        }
      `}</style>

      <section className="yor-section">
        {/* Başlık */}
        <motion.div
          className="yor-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="yor-eyebrow">Müşteri Deneyimleri</span>
          <h2 className="yor-title">
            Onların <em>Sözleri</em>
          </h2>
          <p className="yor-subtitle">
            Müşterilerimizin deneyimleri, bizim için en değerli referanstır. Samimiyet ve kaliteyi onların yorumlarında görebilirsiniz.
          </p>
          <div className="yor-line" />
        </motion.div>

        {/* İstatistikler */}
        <motion.div
          className="yor-stats"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} className="yor-stat" variants={itemVariants}>
              <span className="yor-stat-value">{s.value}</span>
              <span className="yor-stat-label">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Yorum kartları */}
        <motion.div
          className="yor-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {comments.map((item) => (
            <motion.div key={item.id} className="yor-card" variants={itemVariants}>
              <div className="yor-stars">
                {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
              </div>

              <p className="yor-text">"{item.text}"</p>

              <div className="yor-author">
                <div className="yor-author-name">{item.name}</div>
                <div className="yor-author-service">{item.service}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </>
  );
};

export default Yorumlar;
