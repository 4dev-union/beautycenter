import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    console.log(email, password)
  }

  return (
    <div className="min-h-screen flex">
      {/* SOL TARAF (RESİM) */}
      <div className="hidden md:flex w-1/2 relative h-screen overflow-hidden">
        <img
          src="/register.png"
          alt="Login Visual"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        {/* yazı */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-center px-16 lg:px-20 text-white"
          initial={{ opacity: 0, x: -80, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <motion.h1
            className="text-5xl font-bold mb-4 leading-tight"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Tekrar Hoş Geldin 👋
          </motion.h1>

          <motion.p
            className="text-xl max-w-md leading-relaxed text-white/90"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Güzelliğini bizimle keşfetmeye devam et.
          </motion.p>
        </motion.div>
      </div>

      {/* SAĞ TARAF */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-[#f8f8f8] px-6">
        <motion.div
          className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-lg flex flex-col gap-4"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <h2 className="text-2xl font-bold text-center">
            Giriş Yap
          </h2>

          <input
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-green-400"
          />

          <input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-green-400"
          />

          <Link
            to="/passwordforget"
            className="text-sm text-green-600 hover:underline text-right"
          >
            Şifremi Unuttum
          </Link>

          <motion.button
            onClick={handleLogin}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold shadow-md hover:shadow-lg"
          >
            Giriş Yap
          </motion.button>

          <p className="text-sm text-center">
            Hesabın yok mu?{' '}
            <Link to="/register" className="text-green-600 font-semibold">
              Kayıt Ol
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default Login