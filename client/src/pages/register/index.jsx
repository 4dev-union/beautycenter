import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

const handleRegister = async () => {
  setMessage('')
  setError('')

  try {
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        name,
        username,
        email,
        password,
      }),
    })

    const data = await response.json()

    if (response.ok) {
      setMessage(data.message || 'Kayıt başarılı')
      setName('')
      setUsername('')
      setEmail('')
      setPassword('')
    } else {
      setError(data.error || data.message || 'Kayıt başarısız')
      console.log(data)
    }
  } catch (err) {
    console.error(err)
    setError('Sunucuya bağlanılamadı')
  }
}

  return (
    <div className="min-h-screen flex">
      <div className="hidden md:flex w-1/2 relative h-screen overflow-hidden">
        <img
          src="/register.png"
          alt="Register Visual"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

        <motion.div
          className="absolute inset-0 flex flex-col justify-center px-12 lg:px-20 text-white"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-4xl lg:text-5xl font-bold mb-4 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hoş Geldin 👋
          </motion.h1>

          <motion.p
            className="text-lg lg:text-xl max-w-md leading-relaxed text-white/90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Hesap oluştur ve platformu keşfetmeye başla.
          </motion.p>
        </motion.div>
      </div>

      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50 px-6 py-10">
        <motion.div
          className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md flex flex-col gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.h2
            className="text-2xl font-bold text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Kayıt Ol
          </motion.h2>

          <motion.input
            type="text"
            placeholder="Ad Soyad"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          />

          <motion.input
            type="email"
            placeholder="E-posta"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          />

          <motion.input
            type="password"
            placeholder="Şifre"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          />

          {message && (
            <p className="text-sm text-green-600 text-center bg-green-50 py-2 rounded-lg">
              {message}
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600 text-center bg-red-50 py-2 rounded-lg">
              {error}
            </p>
          )}

          <motion.button
            onClick={handleRegister}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Kayıt Ol
          </motion.button>

          <motion.p
            className="text-sm text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Zaten hesabın var mı?{' '}
            <Link to="/login" className="text-green-600 font-semibold">
              Giriş Yap
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  )
}

export default Register