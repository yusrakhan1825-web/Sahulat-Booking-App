
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, Crown, LogOut, UserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function HomeNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    setMenuOpen(false)
    navigate('/login')
  }

  return (
    <nav className="relative z-30 bg-[#171512] border-b border-[#B38A3E]/30">
      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        <Link to="/" className="flex items-center gap-3 no-underline">
          <div className="w-11 h-11 rounded-xl bg-[#B38A3E] flex items-center justify-center">
            <Crown className="w-6 h-6 text-[#171512]" />
          </div>

          <div>
            <h2 className="text-xl font-extrabold tracking-wide text-[#E3C47E]">
              SAHULAT
            </h2>
            <p className="text-[10px] tracking-[3px] text-[#C8BFAE]">
              BOOKING SERVICES
            </p>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-[#E8DCC4] hover:text-[#D6B46D] text-sm font-medium no-underline">
            Home
          </Link>

          <a href="#services" className="text-[#E8DCC4] hover:text-[#D6B46D] text-sm font-medium no-underline">
            Services
          </a>

          <a href="#providers" className="text-[#E8DCC4] hover:text-[#D6B46D] text-sm font-medium no-underline">
            Providers
          </a>

          {user ? (
            <>
              <Link
                to={profile?.role === 'provider' ? '/provider' : '/customer'}
                className="flex items-center gap-2 text-[#E8DCC4] hover:text-[#D6B46D] text-sm no-underline"
              >
                <UserRound className="w-4 h-4" />
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-[#B38A3E] hover:bg-[#96702F] text-white px-5 py-2.5 rounded-lg text-sm font-bold transition"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-[#E8DCC4] hover:text-[#D6B46D] text-sm no-underline">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-[#B38A3E] hover:bg-[#96702F] text-white px-5 py-2.5 rounded-lg text-sm font-bold no-underline transition"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#D6B46D] p-2"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#211E19] border-t border-[#B38A3E]/20 px-6 py-5 flex flex-col gap-5">
          <Link onClick={() => setMenuOpen(false)} to="/" className="text-[#E8DCC4] no-underline">
            Home
          </Link>

          <a onClick={() => setMenuOpen(false)} href="#services" className="text-[#E8DCC4] no-underline">
            Services
          </a>

          <a onClick={() => setMenuOpen(false)} href="#providers" className="text-[#E8DCC4] no-underline">
            Providers
          </a>

          {user ? (
            <>
              <Link
                onClick={() => setMenuOpen(false)}
                to={profile?.role === 'provider' ? '/provider' : '/customer'}
                className="text-[#E8DCC4] no-underline"
              >
                Dashboard
              </Link>

              <button onClick={handleLogout} className="text-left text-[#D6B46D]">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link onClick={() => setMenuOpen(false)} to="/login" className="text-[#E8DCC4] no-underline">
                Login
              </Link>

              <Link onClick={() => setMenuOpen(false)} to="/register" className="text-[#D6B46D] no-underline font-bold">
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  )
}
