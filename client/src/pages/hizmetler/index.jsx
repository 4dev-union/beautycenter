import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const categories = [
  "Tümü",
  "Cilt Bakımı",
  "Kirpik",
  "Kaş",
  "Tırnak",
  "Saç",
  "Zayıflama",
];

// Her kategoriye özgü gradient + ikon
// Gerçek fotoğraf ekleyince sadece image alanını doldurun — gradient otomatik gizlenir.
const categoryMeta = {
  "Cilt Bakımı": {
    gradient: "linear-gradient(155deg, #f7e0ce 0%, #dfa882 40%, #b87352 100%)",
    icon: "✦",
  },
  "Kirpik": {
    gradient: "linear-gradient(155deg, #1a1a2e 0%, #3b2f5e 50%, #7b5ea7 100%)",
    icon: "◈",
  },
  "Kaş": {
    gradient: "linear-gradient(155deg, #2a1a0e 0%, #6b4220 50%, #a0723a 100%)",
    icon: "⌒",
  },
  "Tırnak": {
    gradient: "linear-gradient(155deg, #fce4ec 0%, #f48fb1 50%, #b8265a 100%)",
    icon: "❋",
  },
  "Saç": {
    gradient: "linear-gradient(155deg, #1a1206 0%, #4a3218 50%, #8c6840 100%)",
    icon: "∿",
  },
  "Zayıflama": {
    gradient: "linear-gradient(155deg, #e8f5e9 0%, #76c475 50%, #2e7d32 100%)",
    icon: "◉",
  },
};

const galleryItems = [
  {
    id: 1,
    category: "Cilt Bakımı",
    image:"/Ekran görüntüsü 2026-03-27 163646.png",
    desc: "Derin nemlendirme & arındırma",
  },
  {
    id: 2,
    category: "Kirpik",
    image: "/Ekran görüntüsü 2026-03-27 163753.png",
    title: "Kirpik Lifting",
    desc: "Doğal & kalıcı kıvrım",
  },
  {
    id: 3,
    category: "Kaş",
    image: "/Ekran görüntüsü 2026-03-27 163849.png",
    title: "Kaş Laminasyonu",
    desc: "Şekillendirme & dolgunlaştırma",
  },
  {
    id: 4,
    category: "Tırnak",
    image: "/Ekran görüntüsü 2026-03-27 163924.png",
    title: "Manikür & Pedikür",
    desc: "Profesyonel el & ayak bakımı",
  },
  {
    id: 5,
    category: "Saç",
    image: "/Ekran görüntüsü 2026-03-27 164055.png",
    title: "Saç Boyama",
    desc: "Renk & parlaklık tedavisi",
  },
  {
    id: 6,
    category: "Zayıflama",
    image: "/Ekran görüntüsü 2026-03-27 164127.png",
    title: "Bölgesel İncelme",
    desc: "Hedefli şekillendirme seansı",
  },
];

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500&display=swap');

  .gw * { box-sizing: border-box; }

  .gw {
    --cream: #f9f4ef;
    --warm-white: #fdfaf7;
    --gold: #b8975a;
    --gold-light: #d4b483;
    --dark: #1a1612;
    --mid: #5c4f42;
    --muted: #9c8e82;
    background: var(--cream);
    font-family: 'Jost', sans-serif;
    min-height: 100vh;
    padding: 80px 24px;
    position: relative;
    overflow: hidden;
  }

  .gw::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }

  .gw::after {
    content: '';
    position: absolute; top: -300px; right: -200px;
    width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(184,151,90,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .gw-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }

  /* HEADER */
  .gw-header { text-align: center; margin-bottom: 60px; }

  .gw-eyebrow {
    font-weight: 300; font-size: 11px; letter-spacing: 5px;
    text-transform: uppercase; color: var(--gold);
    margin-bottom: 16px; display: block;
  }

  .gw-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(42px, 6vw, 72px); font-weight: 300;
    color: var(--dark); line-height: 1.1;
    margin: 0 0 20px; letter-spacing: -1px;
  }

  .gw-title em { font-style: italic; color: var(--gold); }

  .gw-divider {
    display: flex; align-items: center; justify-content: center;
    gap: 12px; margin: 0 auto 16px;
  }

  .gw-divider span { display: block; height: 1px; width: 60px; background: var(--gold-light); }
  .gw-divider i { color: var(--gold); font-size: 12px; font-style: normal; }

  .gw-subtitle { font-weight: 300; font-size: 15px; color: var(--muted); letter-spacing: 1px; margin: 0; }

  /* FILTERS */
  .gw-filters {
    display: flex; flex-wrap: wrap;
    justify-content: center; gap: 8px; margin-bottom: 56px;
  }

  .gw-fbtn {
    font-family: 'Jost', sans-serif;
    font-size: 11px; font-weight: 500; letter-spacing: 2.5px;
    text-transform: uppercase; padding: 10px 22px;
    border: 1px solid transparent; cursor: pointer;
    transition: all 0.35s ease; background: transparent; color: var(--mid);
    position: relative;
  }

  .gw-fbtn::after {
    content: ''; position: absolute;
    bottom: -1px; left: 50%; right: 50%;
    height: 1px; background: var(--gold); transition: all 0.35s ease;
  }

  .gw-fbtn:hover { color: var(--dark); }
  .gw-fbtn:hover::after { left: 0; right: 0; }
  .gw-fbtn.on { color: var(--cream); border-color: var(--dark); background: var(--dark); }
  .gw-fbtn.on::after { display: none; }

  /* GRID */
  .gw-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 2px; }
  @media(max-width:900px){ .gw-grid { grid-template-columns: repeat(2,1fr); } }
  @media(max-width:560px){ .gw-grid { grid-template-columns: 1fr; } }

  /* CARD */
  .gw-card { position: relative; overflow: hidden; cursor: pointer; aspect-ratio: 3/4; }

  .gw-card-bg {
    position: absolute; inset: 0;
    transition: transform 0.7s cubic-bezier(.25,.46,.45,.94);
  }

  .gw-card:hover .gw-card-bg { transform: scale(1.07); }

  .gw-card-bg::after {
    content: ''; position: absolute; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
    background-size: 200px; mix-blend-mode: overlay; opacity: .5;
  }

  .gw-card-photo {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.7s cubic-bezier(.25,.46,.45,.94), filter .5s;
    filter: brightness(.92) saturate(.9);
  }

  .gw-card:hover .gw-card-photo { transform: scale(1.08); filter: brightness(.7) saturate(.8); }

  .gw-card-icon {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 72px; color: rgba(255,255,255,.18);
    pointer-events: none;
    transition: opacity .4s, transform .5s;
  }

  .gw-card:hover .gw-card-icon { opacity: .08; transform: scale(1.3); }

  /* Always-visible label strip */
  .gw-card-strip {
    position: absolute; bottom: 0; left: 0; right: 0;
    padding: 20px 24px 18px;
    background: linear-gradient(to top, rgba(10,8,6,.72) 0%, transparent 100%);
    transition: opacity .35s;
  }

  .gw-card:hover .gw-card-strip { opacity: 0; }

  .gw-strip-cat {
    font-size: 9px; font-weight: 500; letter-spacing: 2.5px;
    text-transform: uppercase; color: var(--gold-light); margin-bottom: 4px; display: block;
  }

  .gw-strip-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 18px; font-weight: 400; color: #fff; margin: 0; line-height: 1.2;
  }

  /* Hover overlay */
  .gw-card-ov {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,8,6,.9) 0%, rgba(10,8,6,.28) 45%, transparent 70%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 28px; opacity: 0; transition: opacity .45s;
  }

  .gw-card:hover .gw-card-ov { opacity: 1; }

  .ov-cat {
    font-size: 9px; font-weight: 500; letter-spacing: 3px; text-transform: uppercase;
    color: var(--gold); margin-bottom: 8px;
    transform: translateY(10px); transition: transform .45s ease .05s;
  }
  .gw-card:hover .ov-cat { transform: translateY(0); }

  .ov-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 400; color: #fff; margin: 0 0 6px; line-height: 1.2;
    transform: translateY(10px); transition: transform .45s ease .08s;
  }
  .gw-card:hover .ov-title { transform: translateY(0); }

  .ov-desc {
    font-size: 12px; font-weight: 300; color: rgba(255,255,255,.6);
    letter-spacing: .5px; margin: 0 0 16px;
    transform: translateY(10px); transition: transform .45s ease .1s;
  }
  .gw-card:hover .ov-desc { transform: translateY(0); }

  .ov-cta {
    display: flex; align-items: center; gap: 8px;
    font-size: 10px; font-weight: 500; letter-spacing: 2.5px;
    text-transform: uppercase; color: var(--gold);
    transform: translateY(10px); transition: transform .45s ease .12s;
  }
  .gw-card:hover .ov-cta { transform: translateY(0); }

  .ov-line {
    display: block; height: 1px; width: 24px; background: var(--gold);
    transition: width .3s;
  }
  .gw-card:hover .ov-line { width: 40px; }

  /* Corner */
  .gw-corner {
    position: absolute; top: 16px; right: 16px;
    width: 28px; height: 28px; opacity: 0; transition: opacity .4s;
  }
  .gw-card:hover .gw-corner { opacity: 1; }
  .gw-corner::before,.gw-corner::after { content:''; position:absolute; background:var(--gold); }
  .gw-corner::before { top:0; right:0; width:1px; height:100%; }
  .gw-corner::after  { top:0; right:0; width:100%; height:1px; }

  /* MODAL */
  .gw-modal-bd {
    position: fixed; inset: 0; background: rgba(10,8,6,.85);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000; padding: 20px;
    animation: bdIn .4s ease; backdrop-filter: blur(6px);
  }
  @keyframes bdIn { from{opacity:0} to{opacity:1} }

  .gw-modal {
    background: var(--warm-white); max-width: 540px; width: 100%;
    position: relative; overflow: hidden;
    animation: mIn .45s cubic-bezier(.34,1.56,.64,1);
  }
  @keyframes mIn {
    from{opacity:0;transform:scale(.92) translateY(20px)}
    to{opacity:1;transform:scale(1) translateY(0)}
  }

  .gw-modal-vis { position: relative; aspect-ratio: 4/3; overflow: hidden; }

  .gw-modal-vis-bg { position: absolute; inset: 0; }

  .gw-modal-vis-bg::after {
    content: ''; position: absolute; inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
    background-size: 200px; mix-blend-mode: overlay; opacity: .5;
  }

  .gw-modal-vis-icon {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 90px; color: rgba(255,255,255,.22); pointer-events: none;
  }

  .gw-modal-vis img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  }

  .gw-modal-vis-ov {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(10,8,6,.5) 0%, transparent 60%);
  }

  .gw-modal-body { padding: 28px 32px 32px; }

  .gw-m-cat {
    font-size: 10px; font-weight: 500; letter-spacing: 3px;
    text-transform: uppercase; color: var(--gold); margin-bottom: 10px; display: block;
  }

  .gw-m-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 32px; font-weight: 300; color: var(--dark); margin: 0 0 8px; line-height: 1.15;
  }

  .gw-m-desc {
    font-size: 13px; font-weight: 300; color: var(--muted);
    letter-spacing: .5px; margin: 0 0 24px;
  }

  .gw-m-div { height: 1px; background: linear-gradient(90deg, var(--gold-light), transparent); margin-bottom: 24px; }

  .gw-m-btn {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 10px; font-weight: 500; letter-spacing: 2.5px;
    text-transform: uppercase; color: var(--dark);
    background: none; border: none; cursor: pointer; padding: 0;
    font-family: 'Jost', sans-serif; transition: color .3s;
  }
  .gw-m-btn:hover { color: var(--gold); }
  .gw-m-btn-line { display: block; height: 1px; width: 32px; background: currentColor; transition: width .3s; }
  .gw-m-btn:hover .gw-m-btn-line { width: 48px; }

  .gw-close {
    position: absolute; top: 16px; right: 16px;
    width: 36px; height: 36px; background: rgba(10,8,6,.55);
    border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background .3s; z-index: 10;
  }
  .gw-close:hover { background: var(--gold); }
  .gw-close svg { width: 14px; height: 14px; stroke: #fff; stroke-width: 1.5; }

  /* Fade in */
  .gw-appear { animation: gwFadeUp .5s ease both; }
  @keyframes gwFadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
`;

export default function Hizmetler() {
  const [active, setActive] = useState("Tümü");
  const [selected, setSelected] = useState(null);
  const [animKey, setAnimKey] = useState(0);

  const filtered =
    active === "Tümü"
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

  const handleFilter = (cat) => { setActive(cat); setAnimKey((k) => k + 1); };
  const m = (cat) => categoryMeta[cat] || {};

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <style>{style}</style>
      <section className="gw">
        <div className="gw-inner">

          <header className="gw-header">
            <span className="gw-eyebrow">Çalışmalarımız</span>
            <h2 className="gw-title">Güzelliğin <em>Sanatı</em></h2>
            <div className="gw-divider"><span /><i>✦</i><span /></div>
            <p className="gw-subtitle">Gerçek sonuçlarımızı keşfedin</p>
          </header>

          <nav className="gw-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilter(cat)}
                className={`gw-fbtn${active === cat ? " on" : ""}`}
              >
                {cat}
              </button>
            ))}
          </nav>

          <div className="gw-grid" key={animKey}>
            {filtered.map((item, i) => (
              <div
                key={item.id}
                className="gw-card gw-appear"
                style={{ animationDelay: `${i * 0.07}s` }}
                onClick={() => setSelected(item)}
              >
                {/* Gradient bg */}
                <div className="gw-card-bg" style={{ background: m(item.category).gradient }} />

                {/* Decorative icon */}
                {!item.image && (
                  <div className="gw-card-icon">{m(item.category).icon}</div>
                )}

                {/* Real photo */}
                {item.image && (
                  <img className="gw-card-photo" src={item.image} alt={item.title} />
                )}

                {/* Always-visible strip */}
                {!item.image && (
                  <div className="gw-card-strip">
                    <span className="gw-strip-cat">{item.category}</span>
                    <p className="gw-strip-title">{item.title}</p>
                  </div>
                )}

                <div className="gw-corner" />

                {/* Hover overlay */}
                <div className="gw-card-ov">
                  <span className="ov-cat">{item.category}</span>
                  <h3 className="ov-title">{item.title}</h3>
                  <p className="ov-desc">{item.desc}</p>
                  <div className="ov-cta"><span className="ov-line" />İncele</div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Modal */}
        {selected && (
          <div className="gw-modal-bd" onClick={() => setSelected(null)}>
            <div className="gw-modal" onClick={(e) => e.stopPropagation()}>
              <div className="gw-modal-vis">
                <div className="gw-modal-vis-bg" style={{ background: m(selected.category).gradient }} />
                {!selected.image && (
                  <div className="gw-modal-vis-icon">{m(selected.category).icon}</div>
                )}
                {selected.image && <img src={selected.image} alt={selected.title} />}
                <div className="gw-modal-vis-ov" />
                <button className="gw-close" onClick={() => setSelected(null)} aria-label="Kapat">
                  <svg viewBox="0 0 24 24" fill="none">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
              <div className="gw-modal-body">
                <span className="gw-m-cat">{selected.category}</span>
                <h3 className="gw-m-title">{selected.title}</h3>
                <p className="gw-m-desc">{selected.desc}</p>
                <div className="gw-m-div" />
    <Link to="/randevu" className="gw-m-btn">
  <span className="gw-m-btn-line" />
  Randevu Al
</Link>
              </div>
            </div>
          </div>
        )}

      </section>
    </>
  );
}
