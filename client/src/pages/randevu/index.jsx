import React, { useState } from "react";

const Randevu = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service || !form.date || !form.time) {
      alert("Lütfen tüm alanları doldurun.");
      return;
    }
    alert("Randevunuz alındı 🎉");
    setForm({ name: "", phone: "", service: "", date: "", time: "" });
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Jost:wght@300;400;500&display=swap');
        .rv-wrap * { box-sizing: border-box; }
        .rv-input::placeholder { color: #9c8e82; font-weight: 300; letter-spacing: 0.5px; }
        .rv-input:focus { border-color: #b8975a !important; }
        .rv-select option { background: #fdfaf7; color: #1a1612; }
        .rv-btn {
          width: 100%; padding: 14px;
          background: #1a1612; color: #f9f4ef;
          border: 1px solid #1a1612; cursor: pointer;
          font-family: 'Jost', sans-serif;
          font-size: 11px; font-weight: 500;
          letter-spacing: 3px; text-transform: uppercase;
          transition: background 0.3s, color 0.3s, border-color 0.3s;
        }
        .rv-btn:hover { background: #b8975a; border-color: #b8975a; color: #fff; }
        .rv-ornament {
          position: absolute;
          border: 1px solid rgba(184,151,90,0.25);
          pointer-events: none;
        }
      `}</style>

      <div className="rv-wrap min-h-screen flex flex-col md:flex-row" style={{ background: "#f9f4ef" }}>

        {/* SOL TARAF */}
        <div
          className="hidden md:flex md:w-1/2 relative flex-col justify-center px-10 lg:px-16"
          style={{ background: "#1a1612", minHeight: "100vh" }}
        >
          <div className="rv-ornament" style={{ top: 32, left: 32, width: 48, height: 48, borderRight: "none", borderBottom: "none" }} />
          <div className="rv-ornament" style={{ top: 32, right: 32, width: 48, height: 48, borderLeft: "none", borderBottom: "none" }} />
          <div className="rv-ornament" style={{ bottom: 32, left: 32, width: 48, height: 48, borderRight: "none", borderTop: "none" }} />
          <div className="rv-ornament" style={{ bottom: 32, right: 32, width: 48, height: 48, borderLeft: "none", borderTop: "none" }} />

          <div style={{ position: "relative", zIndex: 1 }}>
            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 10, fontWeight: 500,
              letterSpacing: "5px", textTransform: "uppercase",
              color: "#b8975a", marginBottom: 32, display: "block"
            }}>
              Hilal Nihal Beauty
            </p>

            <h1 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(38px, 4vw, 58px)",
              fontWeight: 300, lineHeight: 1.15,
              color: "#f9f4ef", margin: "0 0 28px", letterSpacing: "-0.5px"
            }}>
              Kendinize özel bakım için{" "}
              <em style={{ fontStyle: "italic", color: "#d4b483" }}>randevunuzu</em>{" "}
              oluşturun.
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
              <span style={{ display: "block", height: 1, width: 48, background: "#b8975a" }} />
              <span style={{ color: "#b8975a", fontSize: 12 }}>✦</span>
              <span style={{ display: "block", height: 1, width: 48, background: "#b8975a" }} />
            </div>

            <p style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: 14, fontWeight: 300,
              color: "rgba(249,244,239,0.6)", maxWidth: 360, lineHeight: 1.9, margin: 0
            }}>
              Size uygun tarih ve saati seçin, güzellik rutininizi profesyonel
              dokunuşlarla planlayın.
            </p>
          </div>
        </div>

        {/* SAĞ TARAF — FORM */}
        <div
          className="w-full md:w-1/2 min-h-screen flex items-center justify-center px-6 py-16"
          style={{ background: "#fdfaf7" }}
        >
          <div className="w-full max-w-md">

            <div style={{ marginBottom: 48, textAlign: "center" }}>
              <span style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 10, fontWeight: 500, letterSpacing: "4px",
                textTransform: "uppercase", color: "#b8975a",
                display: "block", marginBottom: 14
              }}>
                Randevu Formu
              </span>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 38, fontWeight: 300,
                color: "#1a1612", margin: "0 0 12px", lineHeight: 1.1
              }}>
                Randevu{" "}
                <em style={{ fontStyle: "italic", color: "#b8975a" }}>Oluştur</em>
              </h2>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
                <span style={{ display: "block", height: "0.5px", width: 40, background: "#d4b483" }} />
                <span style={{ color: "#b8975a", fontSize: 11 }}>✦</span>
                <span style={{ display: "block", height: "0.5px", width: 40, background: "#d4b483" }} />
              </div>
              <p style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: 13, fontWeight: 300,
                color: "#9c8e82", margin: 0, letterSpacing: "0.5px"
              }}>
                Bilgilerinizi doldurun, sizinle en kısa sürede ilgilenelim.
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 28 }}>
              {[
                { type: "text", name: "name", placeholder: "Ad Soyad" },
                { type: "tel", name: "phone", placeholder: "Telefon Numarası" },
              ].map(({ type, name, placeholder }) => (
                <input
                  key={name}
                  type={type}
                  name={name}
                  placeholder={placeholder}
                  value={form[name]}
                  onChange={handleChange}
                  className="rv-input"
                  style={{
                    width: "100%", padding: "10px 0",
                    borderBottom: "1px solid #d4b483",
                    borderTop: "none", borderLeft: "none", borderRight: "none",
                    background: "transparent", outline: "none",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: 14, fontWeight: 300,
                    color: "#1a1612", letterSpacing: "0.5px",
                    transition: "border-color 0.3s",
                  }}
                />
              ))}

              <select
                name="service"
                value={form.service}
                onChange={handleChange}
                className="rv-select"
                style={{
                  width: "100%", padding: "10px 0",
                  borderBottom: "1px solid #d4b483",
                  borderTop: "none", borderLeft: "none", borderRight: "none",
                  background: "transparent", outline: "none",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: 14, fontWeight: 300,
                  color: form.service ? "#1a1612" : "#9c8e82",
                  letterSpacing: "0.5px", cursor: "pointer",
                  appearance: "none",
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23b8975a' stroke-width='1.2' fill='none'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 4px center",
                }}
              >
                <option value="">Hizmet Seçiniz</option>
                <option value="cilt-bakimi">Cilt Bakımı</option>
                <option value="kirpik">Kirpik</option>
                <option value="kas">Kaş</option>
                <option value="tirnak-bakimi">Tırnak Bakımı</option>
                <option value="sac">Saç</option>
                <option value="zayiflama">Zayıflama</option>
              </select>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {[
                  { type: "date", name: "date" },
                  { type: "time", name: "time" },
                ].map(({ type, name }) => (
                  <input
                    key={name}
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    style={{
                      width: "100%", padding: "10px 0",
                      borderBottom: "1px solid #d4b483",
                      borderTop: "none", borderLeft: "none", borderRight: "none",
                      background: "transparent", outline: "none",
                      fontFamily: "'Jost', sans-serif",
                      fontSize: 14, fontWeight: 300,
                      color: "#1a1612", letterSpacing: "0.5px",
                    }}
                  />
                ))}
              </div>

              <div style={{ marginTop: 8 }}>
                <button type="submit" className="rv-btn">
                  Randevu Al
                </button>
              </div>
            </form>

          </div>
        </div>
      </div>
    </>
  );
};

export default Randevu;