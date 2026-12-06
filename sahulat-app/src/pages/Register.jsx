import { useState } from 'react'
import { auth, db } from '../lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const [role, setRole] = useState('customer')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [category, setCategory] = useState('Electrician')
  const [area, setArea] = useState('Gulshan-e-Iqbal')
  const [priceRange, setPriceRange] = useState('PKR 1,000 - 2,500')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      const uid = cred.user.uid

      await setDoc(doc(db, 'profiles', uid), {
        full_name: fullName,
        email,
        role,
        created_at: serverTimestamp(),
      })

      if (role === 'provider') {
        await setDoc(doc(db, 'providers', uid), {
          user_id: uid,
          full_name: fullName,
          category,
          area,
          price_range: priceRange,
          status: 'pending',
          created_at: serverTimestamp(),
        })
      }

      setLoading(false)
      navigate(role === 'provider' ? '/provider' : '/customer')
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-md border border-slate-200 p-8">
        <Link to="/" className="text-xs text-emerald-700 font-semibold hover:underline">
          ← Back to Home
        </Link>
        <h1 className="text-2xl font-bold text-emerald-700 text-center mt-2">Create Sahulat Account</h1>

        <div className="grid grid-cols-2 gap-2 mt-5 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={`py-2 text-sm font-semibold rounded-lg ${
              role === 'customer' ? 'bg-white text-emerald-700 shadow' : 'text-slate-600'
            }`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setRole('provider')}
            className={`py-2 text-sm font-semibold rounded-lg ${
              role === 'provider' ? 'bg-white text-emerald-700 shadow' : 'text-slate-600'
            }`}
          >
            Service Provider
          </button>
        </div>

        {error && <div className="mt-4 bg-red-50 text-red-600 p-3 rounded-lg text-sm">{error}</div>}

        <form onSubmit={handleRegister} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Full Name</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password (min 6 chars)</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full border rounded-xl px-3 py-2"
            />
          </div>

          {role === 'provider' && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-700">Service Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1 w-full border rounded-xl px-3 py-2"
                >
                  <option>Electrician</option>
                  <option>Plumber</option>
                  <option>AC Repair</option>
                  <option>Home Tutor</option>
                  <option>Cleaning</option>
                  <option>Health Checkup</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Service Area</label>
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="mt-1 w-full border rounded-xl px-3 py-2"
                >
                  <option>Gulshan-e-Iqbal</option>
                  <option>DHA</option>
                  <option>Clifton</option>
                  <option>North Nazimabad</option>
                  <option>PECHS</option>
                  <option>Johar</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Price Range</label>
                <input
                  type="text"
                  required
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="mt-1 w-full border rounded-xl px-3 py-2"
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-700 text-white py-2.5 rounded-xl font-semibold hover:bg-emerald-800"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-700 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
