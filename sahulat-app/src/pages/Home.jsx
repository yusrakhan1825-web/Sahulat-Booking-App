
import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import {
  ShieldCheck, Star, ArrowRight, Clock,
  Award, Headphones, CheckCircle2
} from 'lucide-react'

import HomeNavbar from '../components/HomeNavbar'
import HeroSection from '../components/HeroSection'
import ProviderCard from '../components/ProviderCard'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Verified Professionals',
    desc: 'Service providers are reviewed before approval.'
  },
  {
    icon: Clock,
    title: 'Simple Booking',
    desc: 'Find and request services with ease.'
  },
  {
    icon: Award,
    title: 'Quality Service',
    desc: 'Discover professionals for everyday needs.'
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    desc: 'Get help when you need assistance.'
  }
]

export default function Home() {
  const { user } = useAuth()

  const [providers, setProviders] = useState([])
  const [category, setCategory] = useState('All')
  const [area, setArea] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = query(
      collection(db, 'providers'),
      where('status', '==', 'approved')
    )

    const unsub = onSnapshot(
      q,
      (snap) => {
        setProviders(
          snap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data()
          }))
        )
        setLoading(false)
      },
      (error) => {
        console.error('Provider loading error:', error)
        setLoading(false)
      }
    )

    return () => unsub()
  }, [])

  const filtered = providers.filter((p) => {
    const name = String(p.full_name || '').toLowerCase()
    const cat = String(p.category || '').toLowerCase()
    const providerArea = String(p.area || '').toLowerCase()
    const searchText = search.toLowerCase()

    const matchCat = category === 'All' || p.category === category
    const matchArea = area === 'All' || p.area === area

    const matchSearch =
      name.includes(searchText) ||
      cat.includes(searchText) ||
      providerArea.includes(searchText)

    return matchCat && matchArea && matchSearch
  })

  return (
    <div className="min-h-screen bg-[#F7F4ED] text-[#29251D]">

      <HomeNavbar />

      <HeroSection
        search={search}
        setSearch={setSearch}
        area={area}
        setArea={setArea}
        category={category}
        setCategory={setCategory}
        isLoggedIn={!!user}
      />

      {/* BENEFITS */}
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-12">
        <div className="text-center mb-10">
          <p className="text-[#A77B2D] uppercase tracking-[3px] text-xs font-bold">
            Why Choose Sahulat
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#211D16] mt-3">
            Service You Can <span className="text-[#B38A3E]">Trust</span>
          </h2>

          <p className="text-[#817968] mt-3 text-sm">
            Making everyday service booking simple and convenient.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-white border border-[#E8DFC9] rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5ECD8] text-[#A77B2D] flex items-center justify-center mb-5">
                  <Icon size={24} />
                </div>

                <h3 className="font-bold text-[#29251D] text-lg">
                  {item.title}
                </h3>

                <p className="text-sm text-[#817968] mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* PROVIDERS */}
      <section id="providers" className="bg-[#211E19] py-16 px-5">
        <div className="max-w-6xl mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-[#D6B46D] text-xs font-bold uppercase tracking-[3px]">
                Explore Professionals
              </p>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">
                Trusted Service <span className="text-[#D6B46D]">Providers</span>
              </h2>

              <p className="text-[#C5BBA8] text-sm mt-3">
                Find the right professional for your needs.
              </p>
            </div>

            <button
              onClick={() => {
                setCategory('All')
                setArea('All')
                setSearch('')
              }}
              className="border border-[#B38A3E] text-[#D6B46D] hover:bg-[#B38A3E] hover:text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition"
            >
              Reset Filters
            </button>
          </div>

          {loading ? (
            <div className="text-center py-16 text-[#D6B46D]">
              Loading service providers...
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((provider) => (
                <div
                  key={provider.id}
                  className="bg-[#FFFDF8] rounded-2xl overflow-hidden border border-[#C6A15A]/30 shadow-lg"
                >
                  <ProviderCard
                    provider={provider}
                    isLoggedIn={!!user}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-5 rounded-2xl border border-[#B38A3E]/30 bg-[#2B2720]">
              <div className="w-16 h-16 rounded-full bg-[#B38A3E]/15 text-[#D6B46D] flex items-center justify-center mx-auto mb-5">
                <SearchIcon />
              </div>

              <h3 className="text-xl font-bold text-white">
                No Providers Found
              </h3>

              <p className="text-[#C5BBA8] text-sm mt-2">
                Try changing your search or filters.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F7F4ED] px-5 py-16">
        <div className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-r from-[#171512] to-[#393023] p-8 sm:p-14 text-center relative overflow-hidden">

          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#B38A3E]/15 blur-3xl rounded-full" />

          <div className="relative">
            <Star className="w-9 h-9 text-[#D6B46D] mx-auto mb-5" />

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Need a Service Today?
            </h2>

            <p className="text-[#D6CCB8] max-w-xl mx-auto mt-4 text-sm sm:text-base">
              Discover trusted professionals and make your everyday tasks easier with Sahulat.
            </p>

            <Link
              to={user ? '/customer' : '/register'}
              className="inline-flex items-center gap-2 mt-8 bg-[#B38A3E] hover:bg-[#96702F] text-white px-7 py-3.5 rounded-xl font-bold text-sm no-underline transition"
            >
              Get Started <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#171512] text-white px-5 pt-12 pb-7 border-t border-[#B38A3E]/30">
        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-10">

            <div>
              <h2 className="text-2xl font-extrabold text-[#D6B46D]">
                SAHULAT
              </h2>
              <p className="text-[#BFB5A2] text-sm mt-3 leading-relaxed max-w-xs">
                Your everyday service partner. Making trusted services easier to discover and book.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-[#D6B46D] mb-4">Quick Links</h3>
              <div className="flex flex-col gap-3 text-sm text-[#C5BBA8]">
                <Link to="/" className="text-inherit no-underline hover:text-[#D6B46D]">Home</Link>
                <a href="#services" className="text-inherit no-underline hover:text-[#D6B46D]">Services</a>
                <a href="#providers" className="text-inherit no-underline hover:text-[#D6B46D]">Providers</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-[#D6B46D] mb-4">Our Promise</h3>
              <div className="flex flex-col gap-3 text-sm text-[#C5BBA8]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6B46D]" />
                  Trusted Providers
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6B46D]" />
                  Easy Booking
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#D6B46D]" />
                  Everyday Convenience
                </span>
              </div>
            </div>

          </div>

          <div className="border-t border-white/10 pt-6 text-center text-xs text-[#938A79]">
            © 2026 Sahulat Bookings. All Rights Reserved.
            <p className="mt-2">Saylani FemHack 2026 (MWAD-I)</p>
          </div>

        </div>
      </footer>

    </div>
  )
}

function SearchIcon() {
  return <span className="text-2xl">⌕</span>
}
