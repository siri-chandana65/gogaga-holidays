import { useEffect, useState } from 'react'
import { fetchFakeFlights } from '../api/fakeFlights'
import FlightCard from './FlightCard'

export default function FlightsDashboard() {
  const [holidayType, setHolidayType] = useState('Indian Holidays')
  const [packageTab, setPackageTab] = useState('withFlights')

  const [destinationCity] = useState('city')
  const [hotelStandard, setHotelStandard] = useState('4 Star')
  const [tripStartDate] = useState('12 Mar 2026')
  const [tripEndDate] = useState('17 Mar 2026')
  const [addLunch, setAddLunch] = useState(false)
  const [addDinner, setAddDinner] = useState(false)

  const adults = 2
  const children = 2
  const passengerLabel = '2 Adults, 2 Children'
  const canLoad = tripStartDate <= tripEndDate

  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (packageTab !== 'withFlights') return
    if (!canLoad) {
      setResults(null)
      setError('Please select valid dates.')
      return
    }

    const t = window.setTimeout(async () => {
      setError(null)
      setLoading(true)
      try {
        const res = await fetchFakeFlights({
          holidayType,
          destinationCity,
          hotelStandard,
          tripStartDate,
          tripEndDate,
          adults,
          children,
        })
        setResults(res)
      } catch (e) {
        setError('Failed to load flights')
        setResults(null)
      } finally {
        setLoading(false)
      }
    }, 250)

    return () => window.clearTimeout(t)
  }, [holidayType, destinationCity, tripStartDate, tripEndDate, canLoad, packageTab])

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
          <div className="flex gap-2">
            {['Indian Holidays', 'International Holidays'].map((t) => {
              const active = holidayType === t
              return (
                <button
                  key={t}
                  type="button"
                  className={[
                    'rounded px-4 py-2 text-sm font-medium',
                    active ? 'bg-black text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50',
                  ].join(' ')}
                  onClick={() => setHolidayType(t)}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <button
            type="button"
            className={[
              'rounded px-3 py-1.5 text-sm font-medium',
              packageTab === 'withFlights' ? 'bg-white border-b-2 border-black text-gray-900' : 'bg-white text-gray-600 hover:text-gray-900',
            ].join(' ')}
            onClick={() => setPackageTab('withFlights')}
          >
            Package with Flights
          </button>
          <button
            type="button"
            className={[
              'rounded px-3 py-1.5 text-sm font-medium',
              packageTab === 'withoutFlights' ? 'bg-white border-b-2 border-black text-gray-900' : 'bg-white text-gray-600 hover:text-gray-900',
            ].join(' ')}
            onClick={() => setPackageTab('withoutFlights')}
          >
            Package without Flights
          </button>
        </div>

        {packageTab !== 'withFlights' ? (
          <div className="mt-6 rounded-2xl border border-gray-200 bg-white">
            <div className="p-10 text-center text-sm text-gray-400">No data found</div>
          </div>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-white overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Destination</div>
                  <div className="text-sm font-medium text-gray-900">City</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Trip start date</div>
                  <div className="text-sm font-medium text-gray-900">{tripStartDate}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">No. of Passengers</div>
                  <div className="text-sm font-medium text-gray-900">{passengerLabel}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                <div className="md:col-span-2">
                  <label className="text-xs text-gray-500 block mb-2">Hotel Standard</label>
                  <div className="flex gap-1">
                    {['3 Star', '4 Star', '5 Star'].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setHotelStandard(star)}
                        className={['px-2 py-1 rounded text-xs font-semibold',
                          hotelStandard === star
                            ? 'bg-black text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        ].join(' ')}
                      >
                        {star.replace(' Star', '★')}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-5">
                  <label className="text-xs text-gray-500 block mb-2">Meals</label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAddLunch((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
                    >
                      <span className={addLunch ? 'inline-flex h-4 w-4 items-center justify-center rounded-sm bg-black text-white text-[10px]' : 'inline-flex h-4 w-4 items-center justify-center rounded-sm border border-gray-300 text-transparent'}>✓</span>
                      Add Lunch
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddDinner((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50"
                    >
                      <span className={addDinner ? 'inline-flex h-4 w-4 items-center justify-center rounded-sm bg-black text-white text-[10px]' : 'inline-flex h-4 w-4 items-center justify-center rounded-sm border border-gray-300 text-transparent'}>✓</span>
                      Add Dinner
                    </button>
                  </div>
                </div>
                <div className="md:col-span-5 flex justify-end">
                  <button
                    type="button"
                    className="h-9 px-6 rounded bg-black text-white flex items-center justify-center disabled:opacity-50 text-sm font-semibold"
                    disabled
                    title="Flights auto-load"
                  >
                    GO
                  </button>
                </div>
              </div>
            </div>

            {results && (
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
                <div className="flex items-center justify-between text-sm">
                  <div>
                    <div className="text-xs opacity-90">Departure - Air India</div>
                    <div className="font-semibold">11:30 → 18:55</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold">₹{(results?.totalRoundTripFare ?? 50000).toFixed(2)}</div>
                    <div className="text-xs opacity-90">Total Round fare</div>
                  </div>
                  <div>
                    <div className="text-xs opacity-90">Return - Air India</div>
                    <div className="font-semibold">00:50 → 01:55</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs opacity-90">for 2 adult, 2 children</div>
                    <div className="text-xs opacity-90">Total Round fare ₹{(results?.totalRoundTripFare ?? 50000).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="p-6">
              {results ? (
                <div>
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <section>
                      <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 mb-3">
                        <div className="text-sm font-semibold text-gray-900">
                          Departure - {results.onward[0]?.fromCode} &rarr; {results.onward[0]?.toCode}
                        </div>
                        <div className="text-xs text-gray-500">Options</div>
                      </div>
                      <div className="flex flex-col gap-3">
                        {results.onward.map((o) => (
                          <FlightCard key={o.id} option={o} adults={adults} children={children} />
                        ))}
                      </div>
                    </section>
                    <section>
                      <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 mb-3">
                        <div className="text-sm font-semibold text-gray-900">
                          Return - {results.returnTrip[0]?.fromCode} &rarr; {results.returnTrip[0]?.toCode}
                        </div>
                        <div className="text-xs text-gray-500">Options</div>
                      </div>
                      <div className="flex flex-col gap-3">
                        {results.returnTrip.map((o) => (
                          <FlightCard key={o.id} option={o} adults={adults} children={children} />
                        ))}
                      </div>
                    </section>
                  </div>
                </div>
              ) : (
                <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center">
                  <div className="text-sm text-gray-500">No flights available.</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

