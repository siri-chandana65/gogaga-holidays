function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

export async function fetchFakeFlights(params) {
  
  await sleep(500)

  const passengerSummary = '2 Adults, 2 Children'

  const onward = [
    {
      id: 'on-1',
      airline: 'Air India Express',
      departTime: '12:05',
      arriveTime: '13:30',
      duration: '1h 25m',
      fromCode: 'HYD',
      toCode: 'GOI',
      stopsText: 'Non Stop',
      isRefundable: true,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12500,
      pricePerChild: 7500,
    },
    {
      id: 'on-2',
      airline: 'Air India',
      departTime: '11:30',
      arriveTime: '18:55',
      duration: '7h 25m',
      fromCode: 'HYD',
      toCode: 'GOI',
      stopsText: '1 Stop',
      isRefundable: true,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 30 kg'],
      pricePerAdult: 14200,
      pricePerChild: 8500,
    },
    {
      id: 'on-3',
      airline: 'Indigo',
      departTime: '20:50',
      arriveTime: '06:20',
      duration: '9h 30m',
      fromCode: 'HYD',
      toCode: 'GOI',
      stopsText: '1 Stop',
      isRefundable: false,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12800,
      pricePerChild: 7800,
    },
    {
      id: 'on-4',
      airline: 'Star Air',
      departTime: '09:50',
      arriveTime: '17:55',
      duration: '8h 05m',
      fromCode: 'HYD',
      toCode: 'GOI',
      stopsText: '1 Stop',
      isRefundable: false,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12400,
      pricePerChild: 7200,
    },
  ]

  const returnTrip = [
    {
      id: 'rt-1',
      airline: 'Air India Express',
      departTime: '12:05',
      arriveTime: '13:30',
      duration: '1h 25m',
      fromCode: 'GOI',
      toCode: 'HYD',
      stopsText: 'Non Stop',
      isRefundable: true,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12500,
      pricePerChild: 7500,
    },
    {
      id: 'rt-2',
      airline: 'Air India',
      departTime: '13:15',
      arriveTime: '06:15',
      duration: '17h 00m',
      fromCode: 'GOI',
      toCode: 'HYD',
      stopsText: '1 Stop',
      isRefundable: true,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 30 kg'],
      pricePerAdult: 14100,
      pricePerChild: 8450,
    },
    {
      id: 'rt-3',
      airline: 'Indigo',
      departTime: '20:50',
      arriveTime: '06:20',
      duration: '9h 30m',
      fromCode: 'GOI',
      toCode: 'HYD',
      stopsText: '1 Stop',
      isRefundable: false,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12650,
      pricePerChild: 7600,
    },
    {
      id: 'rt-4',
      airline: 'Star Air',
      departTime: '09:50',
      arriveTime: '17:55',
      duration: '8h 05m',
      fromCode: 'GOI',
      toCode: 'HYD',
      stopsText: '1 Stop',
      isRefundable: false,
      baggageLines: ['Hand Baggage - 7 kg', 'Check-In Baggage - 20 kg'],
      pricePerAdult: 12500,
      pricePerChild: 7400,
    },
  ]

  const totalRoundTripFare = 50000

  return {
    passengerSummary,
    totalRoundTripFare,
    onward,
    returnTrip,
    tripStartLabel: '12 Mar 2026',
    tripEndLabel: '17 Mar 2026',
  }
}

