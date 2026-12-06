
import { Link } from 'react-router-dom'
import {
  Wrench, Zap, Wind, BookOpen, Sparkles,
  HeartPulse, ShieldCheck, Search, ArrowRight
} from 'lucide-react'

const CATEGORIES = [
  { name: 'Electrician', icon: Zap, color: 'bg-amber-100 text-amber-700' },
  { name: 'Plumber', icon: Wrench, color: 'bg-blue-100 text-blue-700' },
  { name: 'AC Repair', icon: Wind, color: 'bg-cyan-100 text-cyan-700' },
  { name: 'Home Tutor', icon: BookOpen, color: 'bg-yellow-100 text-yellow-800' },
  { name: 'Cleaning', icon: Sparkles, color: 'bg-orange-100 text-orange-700' },
  { name: 'Health Checkup', icon: HeartPulse, color: 'bg-rose-100 text-rose-700' },
]

export default function HeroSection({
  search, setSearch, area, setArea,
  category, setCategory, isLoggedIn
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#171512] px-5 pt-20 pb-28 sm:pt-24 sm:pb-32 text-white">

        <div className="absolute -top-28 -right-20 w-96 h-96 rounded-full bg-[#C49A45]/15 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 w-80 h-80 rounded-full bg-[#A77B2D]/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/40 bg-[#C9A45C]/10 px-4 py-2 text-xs sm:text-sm text-[#E8D5AA] mb-7">
            <ShieldCheck className="w-4 h-4 text-[#D8B56D]" />
            Karachi's Trusted Everyday Service App
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Your Everyday Needs,
            <span className="block text-[#D6B46D] mt-2">
              Our Trusted Solutions.
            </span>
          </h1>

          <p className="text-[#D6CCB8] max-w-2xl mx-auto mt-6 text-sm sm:text-lg leading-relaxed">
            From home repairs to everyday care, discover trusted professionals
            and book the services you need with ease.
          </p>

          <div className="max-w-4xl mx-auto mt-10 bg-[#FFFDF8] rounded-2xl sm:rounded-3xl p-3 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px_auto] gap-3">

              <div className="flex items-center gap-3 px-4 py-3 bg-[#F5F1E8] rounded-xl">
                <Search className="w-5 h-5 text-[#A77B2D] shrink-0" />
                <input
                  type="text"
                  placeholder="Search service or provider..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-[#29251D] text-sm outline-none placeholder:text-[#9A927F]"
                />
              </div>

              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="px-4 py-3 bg-[#F5F1E8] rounded-xl text-[#393329] text-sm font-medium outline-none"
              >
                <option value="All">All Areas (Karachi)</option>
                <option>Gulshan-e-Iqbal</option>
                <option>DHA</option>
                <option>Clifton</option>
                <option>North Nazimabad</option>
                <option>PECHS</option>
                <option>Johar</option>
              </select>

              <Link
                to={isLoggedIn ? '/customer' : '/register'}
                className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#B38A3E] hover:bg-[#96702F] text-white font-bold text-sm transition-all"
              >
                Book Now <ArrowRight className="w-4 h-4" />
              </Link>

            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-5 mt-8 text-xs sm:text-sm text-[#D6CCB8]">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D6B46D]" /> Trusted Providers
            </span>
            <span className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#D6B46D]" /> Easy Booking
            </span>
            <span className="flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-[#D6B46D]" /> Everyday Care
            </span>
          </div>

        </div>
      </section>

      <section id="services" className="relative z-10 max-w-6xl mx-auto w-full px-5 -mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">

          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            const isSelected = category === cat.name

            return (
              <button
                key={cat.name}
                onClick={() => setCategory(isSelected ? 'All' : cat.name)}
                className={`group p-4 rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isSelected
                    ? 'bg-[#292319] text-[#E5C47F] border-[#B38A3E] shadow-lg'
                    : 'bg-[#FFFDF8] text-[#29251D] border-[#E8DFCE] shadow-md hover:border-[#C6A15A]'
                }`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
                  isSelected
                    ? 'bg-[#B38A3E]/20 text-[#E5C47F]'
                    : cat.color
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                <span className="font-bold text-xs sm:text-sm">
                  {cat.name}
                </span>
              </button>
            )
          })}

        </div>
      </section>
    </>
  )
}
