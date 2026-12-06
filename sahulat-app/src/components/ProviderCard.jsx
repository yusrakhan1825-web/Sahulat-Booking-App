
import { MapPin, CheckCircle2, Crown, ArrowRight } from 'lucide-react'

export default function ProviderCard({ provider, onBook }) {
  return (
    <div className="group bg-[#FFFDF8] rounded-2xl border border-[#E5D7B8] p-6 shadow-sm hover:shadow-xl hover:shadow-[#B38A3E]/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">

      <div>
        <div className="flex items-center justify-between gap-2">

          <span className="text-xs font-bold uppercase tracking-wider bg-[#F5ECD8] text-[#96702F] px-3 py-1.5 rounded-full border border-[#E8D5AA]">
            {provider.category}
          </span>

          <span className="text-xs text-[#96702F] font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" />
            Approved
          </span>

        </div>

        <div className="flex items-center gap-3 mt-6">

          <div className="w-14 h-14 rounded-2xl bg-[#211D16] text-[#D6B46D] font-bold text-xl flex items-center justify-center border border-[#B38A3E]/40">
            {(provider.full_name || 'P').charAt(0).toUpperCase()}
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-bold text-[#29251D] truncate">
              {provider.full_name || 'Service Provider'}
            </h3>

            <p className="text-xs text-[#817968] flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#B38A3E]" />
              {provider.area || 'Karachi'}
            </p>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-[#EAE1D0] flex justify-between items-center text-sm">
          <span className="text-[#817968]">Rate Range</span>
          <span className="font-extrabold text-[#96702F]">
            {provider.price_range || 'Contact for price'}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-4 text-xs text-[#817968]">
          <Crown className="w-4 h-4 text-[#B38A3E]" />
          Trusted Sahulat Professional
        </div>
      </div>

      <button
        onClick={onBook}
        className="mt-6 w-full bg-[#211D16] hover:bg-[#B38A3E] text-[#E8D5AA] hover:text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all duration-300"
      >
        Book Service
        <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  )
}
