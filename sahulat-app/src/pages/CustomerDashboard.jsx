import { useEffect, useState, useRef } from 'react'
import { db } from '../lib/firebase'
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  runTransaction,
  doc,
  serverTimestamp,
} from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function CustomerDashboard() {
  const { user, profile } = useAuth()
  const [providers, setProviders] = useState([])
  const [bookings, setBookings] = useState([])
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [areaFilter, setAreaFilter] = useState('All')
  const [selectedProvider, setSelectedProvider] = useState(null)
  const [serviceDate, setServiceDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 12:00 PM')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [notification, setNotification] = useState('')
  const initialLoad = useRef(true)

  useEffect(() => {
    const qProv = query(collection(db, 'providers'), where('status', '==', 'approved'))
    const unsubProv = onSnapshot(qProv, (snap) => {
      setProviders(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })

    if (!user) return () => unsubProv()

    const qBook = query(collection(db, 'bookings'), where('customer_id', '==', user.uid))
    const unsubBook = onSnapshot(qBook, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      if (!initialLoad.current && snap.docChanges().some((c) => c.type === 'modified')) {
        const changed = snap.docChanges().find((c) => c.type === 'modified')?.doc.data()
        if (changed) {
          setNotification(`Booking ${changed.tracking_number} updated to: ${changed.status}`)
          setTimeout(() => setNotification(''), 6000)
        }
      }
      initialLoad.current = false
      setBookings(list)
    })

    return () => {
      unsubProv()
      unsubBook()
    }
  }, [user])

  const handleBook = async (e) => {
    e.preventDefault()
    const counterRef = doc(db, 'counters', 'bookings')
    const nextNum = await runTransaction(db, async (tx) => {
      const snap = await tx.get(counterRef)
      const num = (snap.exists() ? snap.data().count : 0) + 1
      tx.set(counterRef, { count: num })
      return num
    })

    const trackingNumber = `SH-2026-${String(nextNum).padStart(4, '0')}`

    await addDoc(collection(db, 'bookings'), {
      tracking_number: trackingNumber,
      customer_id: user.uid,
      customer_name: profile?.full_name || 'Customer',
      provider_id: selectedProvider.user_id,
      provider_name: selectedProvider.full_name,
      category: selectedProvider.category,
      service_date: serviceDate,
      time_slot: timeSlot,
      address,
      notes,
      status: 'Pending',
      created_at: serverTimestamp(),
    })

    setNotification(`Booking Confirmed! Tracking #: ${trackingNumber}`)
    setSelectedProvider(null)
    setAddress('')
    setNotes('')
  }

  const filteredProviders = providers.filter((p) => {
    const matchCat = categoryFilter === 'All' || p.category === categoryFilter
    const matchArea = areaFilter === 'All' || p.area === areaFilter
    return matchCat && matchArea
  })
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        {notification && (
          <div className="bg-emerald-700 text-white px-4 py-3 rounded-xl shadow font-medium">
            🔔 {notification}
          </div>
        )}

        <div className="bg-white p-5 rounded-2xl shadow-sm border flex flex-wrap gap-4 items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Find Approved Service Providers</h2>
          <div className="flex gap-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm"
            >
              <option value="All">All Categories</option>
              <option>Electrician</option>
              <option>Plumber</option>
              <option>AC Repair</option>
              <option>Home Tutor</option>
              <option>Cleaning</option>
              <option>Health Checkup</option>
            </select>
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className="border rounded-xl px-3 py-2 text-sm"
            >
              <option value="All">All Areas</option>
              <option>Gulshan-e-Iqbal</option>
              <option>DHA</option>
              <option>Clifton</option>
              <option>North Nazimabad</option>
              <option>PECHS</option>
              <option>Johar</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredProviders.map((p) => (
            <div key={p.id} className="bg-white p-5 rounded-2xl shadow-sm border flex flex-col justify-between">
              <div>
                <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-semibold">
                  {p.category}
                </span>
                <h3 className="text-lg font-bold text-slate-800 mt-2">{p.full_name}</h3>
                <p className="text-sm text-slate-600 mt-1">📍 {p.area}</p>
                <p className="text-sm font-medium text-emerald-700 mt-1">💰 {p.price_range}</p>
              </div>
              <button
                onClick={() => setSelectedProvider(p)}
                className="mt-4 w-full bg-emerald-700 text-white py-2 rounded-xl text-sm font-medium hover:bg-emerald-800"
              >
                Book Service
              </button>
            </div>
          ))}
          {filteredProviders.length === 0 && (
            <p className="text-slate-500 text-sm col-span-3">No approved providers found for selected filters.</p>
          )}
        </div>

        {selectedProvider && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-md w-full p-6">
              <h3 className="text-lg font-bold text-slate-800">
                Book {selectedProvider.full_name} ({selectedProvider.category})
              </h3>
              <form onSubmit={handleBook} className="mt-4 space-y-3">
                <div>
                  <label className="block text-sm font-medium">Service Date</label>
                  <input
                    type="date"
                    required
                    value={serviceDate}
                    onChange={(e) => setServiceDate(e.target.value)}
                    className="mt-1 w-full border rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Time Slot</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="mt-1 w-full border rounded-xl px-3 py-2"
                  >
                    <option>10:00 AM - 12:00 PM</option>
                    <option>12:00 PM - 02:00 PM</option>
                    <option>03:00 PM - 05:00 PM</option>
                    <option>06:00 PM - 08:00 PM</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium">House Address</label>
                  <input
                    type="text"
                    required
                    placeholder="House #, Block, Area"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="mt-1 w-full border rounded-xl px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Problem Details (Optional)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1 w-full border rounded-xl px-3 py-2"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProvider(null)}
                    className="w-1/2 border py-2 rounded-xl text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 bg-emerald-700 text-white py-2 rounded-xl text-sm font-medium"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <h2 className="text-lg font-bold text-slate-800 mb-4">My Bookings</h2>
          <div className="space-y-3">
            {bookings.map((b) => (
              <div key={b.id} className="border rounded-xl p-4 flex flex-wrap justify-between items-center gap-3">
                <div>
                  <span className="font-mono font-bold text-emerald-700">{b.tracking_number}</span>
                  <p className="font-medium text-slate-800">
                    {b.provider_name} — {b.category}
                  </p>
                  <p className="text-sm text-slate-500">
                    📅 {b.service_date} | ⏰ {b.time_slot} | 📍 {b.address}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  {b.status}
                </span>
              </div>
            ))}
            {bookings.length === 0 && <p className="text-slate-400 text-sm">You haven't booked any service yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
