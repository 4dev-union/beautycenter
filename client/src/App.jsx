import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/header'
import Footer from './components/footer'
import Home from './pages/home'
import Hizmetler from './pages/hizmetler'
import Yorumlar from './pages/yorumlar'
import Hakkımızda from './pages/hakkımızda'
import Login from './pages/login'
import Register from './pages/register'
import PasswordForget from './pages/passwordforget'
import Randevu from './pages/randevu'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hizmetler" element={<Hizmetler />} />
          <Route path="/yorumlar" element={<Yorumlar />} />
          <Route path="/hakkımızda" element={<Hakkımızda />} />
           <Route path="/login" element={<Login />} />
           <Route path="/register" element={<Register />} />
            <Route path="/passwordforget" element={<PasswordForget />} />
           <Route path="/randevu" element={<Randevu />} />
       
       
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App