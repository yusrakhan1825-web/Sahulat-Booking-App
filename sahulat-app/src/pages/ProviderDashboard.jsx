import { useEffect, useState, useRef } from 'react'
import { db } from '../lib/firebase'
import { doc, onSnapshot, collection, query, where, updateDoc } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function ProviderDashboard() {
  const { user } = useAuth()
  const [provider, setProvider] = useState(null)
  const [jobs, setJobs] = useState([])
  const [alert, setAlert] = useState('')
  const prevCount = useRef(0)

  useEffect(() => {
    if (!user) return
    const unsubProv = onSnapshot(doc(db, 'providers', user.uid), (snap) => {
      if (snap.exists()) setProvider({ id: snap.id, ...snap.data() })
    })

    const q = query(collection(db, 'bookings'), where('provider_id', '==', user.uid))
    const unsubJobs = onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      if (prevCount.current > 0 && list.length > prevCount.current) {
        setAlert('New booking received!')
        setTimeout(() => setAlert(''), 5000)
      }
      prevCount.current = list.length
      setJobs(list)
    })

    return () => {
      unsubProv()
      unsubJobs()
    }
  }, [user])

  const updateJobStatus = async (bookingId, status) => {
    await updateDoc(doc(db, 'bookings', bookingId), { status })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {alert && (
          <div className="bg-emerald-600 text-white px-4 py-3 rounded-xl shadow font-medium">
            🔔 {alert}
          </div>
        )}

        {provider && (
          <div className="bg-white p-6 rounded-2xl shadow-sm border flex flex-wrap justify-between items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">{provider.full_name}</h2>
              <p className="text-sm text-slate-600">
                {provider.category} • {provider.area} • {provider.price_range}
              </p>
            </div>
            <span
              className={`px-3 py-1.5 rounded-full text-sm font-semibold uppercase ${
                provider.status === 'approved'
                  ? 'bg-emerald-100 text-emerald-700'
                  : provider.status === 'rejected'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              Account: {provider.status}
            </span>
          </div>
        )}

        {provider?.status !== 'approved' ? (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-6 rounded-2xl text-center">
            <h3 className="font-bold text-lg">Approval Pending</h3>
            <p className="text-sm mt-1">
              Your profile is currently <b>{provider?.status}</b>. Once Admin approves your account, customers will be able to book your services.
            </p>
          </div>
        ) : (
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 className="text-lg font-bold text-slate-800 mb-4">My Jobs</h2>
            <div className="space-y-4">
              {jobs.map((job) => (
                <div key={job.id} className="border rounded-xl p-4 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-emerald-700">{job.tracking_number}</span>
                      <span className="text-xs bg-slate-100 px-2 py-0.5 rounded font-semibold">{job.status}</span>
                    </div>
                    <p className="font-medium text-slate-800 mt-1">Customer: {job.customer_name}</p>
                    <p className="text-sm text-slate-600">
                      📅 {job.service_date} | ⏰ {job.time_slot}
                    </p>
                    <p className="text-sm text-slate-600">📍 {job.address}</p>
                    {job.notes && <p className="text-xs text-slate-500 mt-1">Note: {job.notes}</p>}
                  </div>

                  <div className="flex gap-2">
                    {job.status === 'Pending' && (
                      <>
                        <button
                          onClick={() => updateJobStatus(job.id, 'Accepted')}
                          className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-emerald-700"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateJobStatus(job.id, 'Cancelled')}
                          className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-red-700"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {job.status === 'Accepted' && (
                      <button
                        onClick={() => updateJobStatus(job.id, 'In Progress')}
                        className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-blue-700"
                      >
                        Start Job (In Progress)
                      </button>
                    )}
                    {job.status === 'In Progress' && (
                      <button
                        onClick={() => updateJobStatus(job.id, 'Completed')}
                        className="bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-emerald-800"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
              {jobs.length === 0 && <p className="text-slate-400 text-sm">No jobs assigned yet.</p>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
