import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import NoDataFound from './components/NoDataFound.jsx'
import FlightsDashboard from './components/FlightsDashboard.jsx'

export default function App() {
 
  const [activeKey, setActiveKey] = useState('Itineraries')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex min-h-screen pt-14">
        <Sidebar activeKey={activeKey} onSelect={setActiveKey} />
        <main className="flex-1 overflow-auto">{activeKey === 'Leads' ? <FlightsDashboard /> : <NoDataFound />}</main>
      </div>
    </div>
  )
}

