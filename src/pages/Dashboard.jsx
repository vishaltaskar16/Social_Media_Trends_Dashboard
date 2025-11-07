import React, { useState } from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import DashboardHeader from '../components/Dashboard/DashboardHeader'
import DashboardHome from '../components/Dashboard/DashboardHome'
import Trends from '../components/Dashboard/Trends'
import Analytics from '../components/Dashboard/Analytics'
import Influencers from '../components/Dashboard/Influencers'
import Alerts from '../components/Dashboard/Alerts'
import Reports from '../components/Dashboard/Reports'
import Comparison from '../components/Dashboard/Comparison'

function Dashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const [activePage, setActivePage] = useState('dashboard')

  const handleNavigation = (page) => {
    setActivePage(page)
    navigate(`/dashboard/${page}`)
  }

  return (
    <div>
      <DashboardHeader activePage={activePage} onNavigate={handleNavigation} />
      
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/influencers" element={<Influencers />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/comparison" element={<Comparison />} />
        </Routes>
      </div>
    </div>
  )
}

export default Dashboard