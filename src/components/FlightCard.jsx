export default function FlightCard({ option, adults, children }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden">
      
      <div className="p-3 border-b border-gray-100 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-red-600 text-white font-bold text-xs shrink-0">
            {option.airline.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-gray-900">{option.airline}</div>
            <div className="text-[10px] text-gray-500">{option.fromCode} → {option.toCode}</div>
          </div>
        </div>

        <div className="flex items-center gap-8 min-w-0">
          <div className="text-center">
            <div className="text-xs font-bold text-gray-900">{option.departTime}</div>
            <div className="text-[10px] text-gray-500">HYD</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold text-gray-600">{option.duration}</div>
            <div className={`text-[10px] font-semibold ${
              option.isRefundable ? 'text-emerald-600' : 'text-orange-600'
            }`}>
              {option.isRefundable ? '↩ Ref' : 'Non-Ref'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold text-gray-900">{option.arriveTime}</div>
            <div className="text-[10px] text-gray-500">GOI</div>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-sm font-bold text-red-600">₹{option.pricePerAdult}</div>
          <div className="text-[10px] text-gray-500">per adult</div>
        </div>
      </div>

     
      <div className="p-3 flex items-center justify-between gap-3 bg-gray-50 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded font-semibold">₹13,300</span>
          <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded font-semibold">₹13,300</span>
          <span className="bg-pink-100 text-pink-700 px-2 py-1 rounded font-semibold">₹29,144</span>
        </div>
        <div className="flex items-center gap-3 border-l border-gray-300 pl-3">
          <span className="flex items-center gap-1">
            <span className="text-gray-700">🛄</span>
            <span className="text-gray-600">{option.baggageLines[0] || 'Baggage'}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="text-gray-700">✓</span>
            <span className="text-gray-600">{option.baggageLines[1] || 'Check-in'}</span>
          </span>
          <span className="text-gray-600">●</span>
          <span className="text-gray-600">{option.isRefundable ? 'Refundable' : 'Non-Ref'}</span>
          <span className="text-gray-600">●</span>
          <span className="text-gray-600">Rules</span>
        </div>
      </div>
    </div>
  )
}

