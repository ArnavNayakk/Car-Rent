import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Bookings from './pages/Bookings'
import CarReport from './pages/CarReport'
import Drivers from './pages/Drivers'
import PaymentDetails from './pages/PaymentDetails'
import Transactions from './pages/Transactions'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'  
import Sidebar from './components/Sidebar'

function App() {
  return (
    <div className='flex'>
      <Sidebar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/booking' element={<Bookings />} />
        <Route path='/car-report' element={<CarReport />} />
        <Route path='/drivers' element={<Drivers />} />
        <Route path='/notification' element={<Notifications />} /> 
        <Route path='/payment-details' element={<PaymentDetails />} />
        <Route path='/settings' element={<Settings />} />
        <Route path='/transaction' element={<Transactions />} />
      </Routes>
    </div>
  )
}

export default App
