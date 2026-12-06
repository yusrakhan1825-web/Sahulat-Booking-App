import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, onSnapshot, doc, updateDoc } from 'firebase/firestore'
import Navbar from '../components/Navbar'

export default function AdminDashboard() {
  const [providers, setProviders] = useState([])
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const unsubProv = onSnapshot(collection(db, 'providers'), (snap) => {
      setProviders(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
    const unsubBook = onSnapshot(collection(db, 'bookings'), (snap) => {
      setBookings(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    })
    return () => {
      unsubProv()
      unsubBook()
    }
  }, [])

  const updateProviderStatus = async (id, status) => {
    await updateDoc(doc(db, 'providers', id), { status })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border">
            <p className="text-sm text-slate-500">Total Providers</p>
            <p className="text-2xl font-bold text-slate-800">{providers.length}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border">
            <p className="text-sm text-slate-500">Pending Approvals</p>
            <p className="text-2xl font-bold text-amber-600">
              {providers.filter((p) => p.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border">
            <p className="text-sm text-slate-500">Total Bookings</p>
            <p className="text-2xl font-bold text-emerald-700">{bookings.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Service Provider Requests</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600 uppercase text-xs">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Area</th>
                  <th className="p-3">Price Range</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {providers.map((p) => (
                  <tr key={p.id}>
                    <td className="p-3 font-medium">{p.full_name}</td>
                    <td className="p-3">{p.category}</td>
                    <td className="p-3">{p.area}</td>
                    <td className="p-3">{p.price_range}</td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                          p.status === 'approved'
                            ? 'bg-emerald-100 text-emerald-700'
                            : p.status === 'rejected'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-3 space-x-2">
                      {p.status !== 'approved' && (
                        <button
                          onClick={() => updateProviderStatus(p.id, 'approved')}
                          className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-emerald-700"
                        >
                          Approve
                        </button>
                      )}
                      {p.status !== 'rejected' && (
                        <button
                          onClick={() => updateProviderStatus(p.id, 'rejected')}
                          className="bg-red-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-red-700"
                        >
                          Reject
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {providers.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-slate-400">
                      No providers registered yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">All Bookings</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600 uppercase text-xs">
                <tr>
                  <th className="p-3">Tracking #</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Provider</th>
                  <th className="p-3">Date & Slot</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="p-3 font-mono font-bold text-emerald-700">{b.tracking_number}</td>
                    <td className="p-3">{b.customer_name}</td>
                    <td className="p-3">
                      {b.provider_name} ({b.category})
                    </td>
                    <td className="p-3">
                      {b.service_date} • {b.time_slot}
                    </td>
                    <td className="p-3 font-semibold">{b.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
