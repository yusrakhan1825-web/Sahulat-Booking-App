import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const { profile, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <nav className="bg-emerald-700 text-white px-6 py-4 flex justify-between items-center shadow">
      <div className="flex items-center gap-3">
        <Link to="/" className="text-xl font-bold tracking-wide hover:opacity-90">
          Sahulat.pk
        </Link>
        {profile && (
          <span className="bg-emerald-900 text-xs uppercase px-2.5 py-1 rounded-full font-semibold">
            {profile.role}
          </span>
        )}
      </div>
      {profile && (
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm hover:underline hidden sm:inline">
            Home
          </Link>
          <span className="text-sm hidden sm:inline">Salam, {profile.full_name}</span>
          <button
            onClick={handleLogout}
            className="bg-white text-emerald-800 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-emerald-50"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
