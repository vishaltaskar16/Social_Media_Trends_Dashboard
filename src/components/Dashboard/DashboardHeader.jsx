import React, { useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import HeaderNotifications from './HeaderNotifications'
import UserMenu from './UserMenu'

function DashboardHeader({ activePage, onNavigate }) {
  const { user } = useAuth()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fas fa-home' },
    { id: 'trends', label: 'Trends', icon: 'fas fa-fire' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
    { id: 'influencers', label: 'Influencers', icon: 'fas fa-users' },
    { id: 'alerts', label: 'Alerts', icon: 'fas fa-bell' },
    { id: 'reports', label: 'Reports', icon: 'fas fa-file-alt' },
    { id: 'comparison', label: 'Comparison', icon: 'fas fa-balance-scale' }
  ]

  // Add keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.altKey) {
        const index = parseInt(e.key) - 1
        if (index >= 0 && index < navItems.length) {
          onNavigate(navItems[index].id)
        }
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [onNavigate, navItems])

  const handleRefresh = () => {
    window.location.reload()
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  return (
    <header className="dashboard-header mb-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h1><i className="fas fa-chart-line"></i> TrendPulse Pro</h1>
            <p className="lead">Real-time social media trend aggregator</p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="d-flex justify-content-end align-items-center">
              <HeaderNotifications />
              <div className="ms-3">
                <UserMenu />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="navbar navbar-expand-lg navbar-custom mt-3">
          <div className="container-fluid">
            <button 
              className="navbar-toggler" 
              type="button" 
              data-bs-toggle="collapse" 
              data-bs-target="#navbarNav"
              aria-label="Toggle navigation"
            >
              <i className="fas fa-bars text-white"></i>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                {navItems.map((item, index) => (
                  <li key={item.id} className="nav-item">
                    <button
                      className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                      onClick={() => onNavigate(item.id)}
                      aria-current={activePage === item.id ? 'page' : undefined}
                      title={`${item.label} (Alt+${index + 1})`}
                    >
                      <i className={`${item.icon} me-1`}></i> 
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="d-flex">
                <button 
                  className="btn btn-light btn-sm me-2"
                  title="Refresh data"
                  onClick={handleRefresh}
                >
                  <i className="fas fa-sync-alt"></i> Refresh
                </button>
                <button 
                  className="btn btn-light btn-sm"
                  title="Toggle fullscreen"
                  onClick={toggleFullscreen}
                >
                  <i className="fas fa-expand"></i>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default DashboardHeader