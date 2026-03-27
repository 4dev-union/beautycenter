import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const PasswordForget = () => {
  const [email, setEmail] = useState('')
  const [isSent, setIsSent] = useState(false)

  const handleSend = () => {
    console.log('Şifre sıfırlama maili gönderildi:', email)
    setIsSent(true)
  }

  return (
    <div className="min-h-screen flex">
      {/* SOL TARAF */}
      <div className="hidden md:flex w-1/2 relative h-screen overflow-hidden">
        <img
          src="/register.png"
          alt="Password Reset Visual"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

        <motion.div
          className="absolute inset-0 flex flex-col justify-center px-16 lg:px-20 text-white"
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.7 }}
        >
          <motion.h1
            className="text-5xl lg:text-6xl font-bold mb-3 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Sorun değil 👍
          </motion.h1>

          <motion.p
            className="text-xl lg:text-2xl max-w-md leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Şifreni kolayca yenileyebilirsin.
          </motion.p>

          <motion.p
            className="text-lg lg:text-xl mt-3 text-white/90 max-w-md leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            E-posta adresini gir, sana hemen bir sıfırlama bağlantısı gönderelim.
          </motion.p>
        </motion.div>
      </div>

      {/* SAĞ TARAF */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-[#f8f8f8] px-6">
        <motion.div
          className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-lg flex flex-col gap-4"
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <motion.h2
            className="text-2xl font-bold text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Şifremi Unuttum
          </motion.h2>

          <motion.p
            className="text-base text-gray-800 text-center leading-relaxed font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            E-posta adresini gir. Sana şifre yenileme bağlantısı gönderelim.
          </motion.p>

          <motion.input
            type="email"
            placeholder="ornek@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-green-400"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          />

          {isSent && (
            <motion.p
              className="text-sm text-green-600 text-center bg-green-50 py-2 rounded-lg"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              Şifre sıfırlama bağlantısı e-posta adresine gönderildi.
            </motion.p>
          )}

          <motion.button
            onClick={handleSend}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold shadow-md hover:shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Link Gönder
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              to="/login"
              className="block text-sm text-center text-green-600 hover:underline"
            >
              Giriş sayfasına dön
            </Link>
          </motion.div>

          <motion.p
            className="text-sm text-center text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Hesabın yok mu?{' '}
            <Link to="/register" className="text-green-600 font-semibold hover:underline">
              Kayıt Ol
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}

export default PasswordForget