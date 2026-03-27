import React from 'react'
import { Link } from 'react-router-dom'
import Tercih from './tercih'

const stats = [
  { value: '10+', label: 'Yıllık Deneyim' },
  { value: '500+', label: 'Mutlu Müşteri' },
  { value: '20+', label: 'Hizmet Çeşidi' },
  { value: '4.9', label: 'Müşteri Memnuniyeti' },
]

const Home = () => {
  return (
    <div className="w-full">
      <section className="relative w-full min-h-[calc(100vh-88px)]">
        {/* Arka plan */}
        <img
          src="/hero.PNG"
          alt="Hilal Nihal Beauty"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
        />

        {/* Overlay — üstten alta koyulaşan gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

        {/* İçerik */}
        <div className="relative z-10 min-h-[calc(100vh-88px)] flex flex-col items-center justify-center px-6 py-16">
          <div className="text-center max-w-4xl mx-auto">

            {/* Başlık */}
            <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight tracking-tight drop-shadow-lg">
              Güzelliğinizi
              <br />
              <span className="text-green-400">Keşfedin</span>
            </h1>

            {/* ✅ Düzeltildi: text-black → text-gray-200 */}
            <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto drop-shadow">
              Güzelliğinize profesyonel dokunuşlar katıyoruz.
            </p>

            {/* Butonlar */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/randevu">
                <button className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg hover:scale-105 transition duration-300">
                  Hemen Randevu Al
                </button>
              </Link>
              <Link to="/hizmetler">
                <button className="border border-white/60 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white/10 transition duration-300 backdrop-blur-sm">
                  Hizmetlerimiz
                </button>
              </Link>
            </div>

            {/* İstatistik kartları */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-2xl py-6 px-4 cursor-pointer transition-all duration-300 hover:-translate-y-2"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.25)',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.15)',
                  }}
                >
                  <h3
                    className="text-3xl font-bold transition duration-300 group-hover:text-green-400"
                    style={{ color: '#ffffff' }}
                  >
                    {stat.value}
                  </h3>
                  <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.75)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <Tercih />
    </div>
  )
}

export default Home
