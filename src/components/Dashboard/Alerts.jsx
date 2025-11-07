import React, { useState, useEffect } from 'react'
import MockDataService from '../../services/MockDataService'

function Alerts() {
  const [filter, setFilter] = useState('all')
  const [selectedAlerts, setSelectedAlerts] = useState([])
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    // In a real app, this would be an API call
    const mockAlerts = MockDataService.generateAlerts()
    setAlerts(mockAlerts)
  }, [])

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === filter)

  const getAlertIcon = (type) => {
    const icons = {
      critical: 'fas fa-exclamation-triangle',
      warning: 'fas fa-exclamation-circle',
      info: 'fas fa-info-circle'
    }
    return icons[type] || 'fas fa-bell'
  }

  const getAlertColor = (type) => {
    const colors = {
      critical: 'text-danger',
      warning: 'text-warning',
      info: 'text-info'
    }
    return colors[type] || 'text-primary'
  }

  const getPlatformIcon = (platform) => {
    const icons = {
      instagram: 'fab fa-instagram',
      twitter: 'fab fa-twitter',
      youtube: 'fab fa-youtube'
    }
    return icons[platform] || 'fas fa-globe'
  }

  const getPlatformColor = (platform) => {
    const colors = {
      instagram: 'var(--instagram)',
      twitter: 'var(--twitter)',
      youtube: 'var(--youtube)'
    }
    return colors[platform] || 'var(--primary)'
  }

  const toggleAlertSelection = (alertId) => {
    setSelectedAlerts(prev => 
      prev.includes(alertId) 
        ? prev.filter(id => id !== alertId)
        : [...prev, alertId]
    )
  }

  const markAsRead = () => {
    // In a real app, this would update the alert status in the backend
    setSelectedAlerts([])
  }

  const getTimeAgo = (timestamp) => {
    const now = new Date()
    const past = new Date(timestamp)
    const diffInMinutes = Math.floor((now - past) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <h2>Alert Center</h2>
          <p className="text-muted">Monitor important notifications and trend alerts</p>
        </div>
        <div className="col-md-6 text-end">
          <div className="d-flex gap-2 justify-content-end">
            {selectedAlerts.length > 0 && (
              <button className="btn btn-success btn-sm" onClick={markAsRead}>
                <i className="fas fa-check me-1"></i> Mark as Read ({selectedAlerts.length})
              </button>
            )}
            <select 
              className="form-select" 
              style={{ width: 'auto' }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Alerts</option>
              <option value="critical">Critical</option>
              <option value="warning">Warning</option>
              <option value="info">Info</option>
            </select>
            <button className="btn btn-primary btn-sm">
              <i className="fas fa-cog"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card border-0 bg-danger text-white">
            <div className="card-body text-center py-3">
              <h4>{alerts.filter(a => a.type === 'critical').length}</h4>
              <small>Critical Alerts</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-warning text-white">
            <div className="card-body text-center py-3">
              <h4>{alerts.filter(a => a.type === 'warning').length}</h4>
              <small>Warnings</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-info text-white">
            <div className="card-body text-center py-3">
              <h4>{alerts.filter(a => a.type === 'info').length}</h4>
              <small>Info Alerts</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 bg-success text-white">
            <div className="card-body text-center py-3">
              <h4>12</h4>
              <small>Resolved</small>
            </div>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="row">
        <div className="col-12">
          {filteredAlerts.length === 0 ? (
            <div className="card border-0 text-center py-5">
              <i className="fas fa-bell-slash fa-3x text-muted mb-3"></i>
              <h5>No alerts found</h5>
              <p className="text-muted">You're all caught up! No new alerts match your filters.</p>
            </div>
          ) : (
            filteredAlerts.map(alert => (
              <div 
                key={alert.id} 
                className={`alert-item ${alert.type === 'critical' ? 'critical' : ''} ${alert.type === 'info' ? 'info' : ''}`}
              >
                <div className="d-flex align-items-start">
                  <div className="form-check me-3 mt-1">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={selectedAlerts.includes(alert.id)}
                      onChange={() => toggleAlertSelection(alert.id)}
                    />
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center mb-2">
                      <i className={`${getAlertIcon(alert.type)} ${getAlertColor(alert.type)} me-2`}></i>
                      <h6 className="mb-0">{alert.title}</h6>
                      <small className="text-muted ms-2">{getTimeAgo(alert.timestamp)}</small>
                    </div>
                    <p className="mb-2">{alert.description}</p>
                    <div className="d-flex align-items-center">
                      <i 
                        className={`${getPlatformIcon(alert.platform)} me-1`}
                        style={{ color: getPlatformColor(alert.platform) }}
                      ></i>
                      <small className="text-muted me-3">{alert.platform}</small>
                      <small className="text-muted">Priority: {alert.priority}</small>
                    </div>
                  </div>
                  <div className="dropdown">
                    <button className="btn btn-sm btn-outline-secondary" data-bs-toggle="dropdown">
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li><a className="dropdown-item" href="#"><i className="fas fa-eye me-2"></i>View Details</a></li>
                      <li><a className="dropdown-item" href="#"><i className="fas fa-bell-slash me-2"></i>Mute Similar</a></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li><a className="dropdown-item text-danger" href="#"><i className="fas fa-trash me-2"></i>Delete</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Alert Settings */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title">Alert Settings</h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="criticalAlerts" defaultChecked />
                    <label className="form-check-label" htmlFor="criticalAlerts">
                      Critical Alerts
                    </label>
                  </div>
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="trendAlerts" defaultChecked />
                    <label className="form-check-label" htmlFor="trendAlerts">
                      Trend Change Alerts
                    </label>
                  </div>
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="influencerAlerts" />
                    <label className="form-check-label" htmlFor="influencerAlerts">
                      Influencer Activity
                    </label>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="emailAlerts" defaultChecked />
                    <label className="form-check-label" htmlFor="emailAlerts">
                      Email Notifications
                    </label>
                  </div>
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="pushAlerts" defaultChecked />
                    <label className="form-check-label" htmlFor="pushAlerts">
                      Push Notifications
                    </label>
                  </div>
                  <div className="form-check form-switch mb-3">
                    <input className="form-check-input" type="checkbox" id="smsAlerts" />
                    <label className="form-check-label" htmlFor="smsAlerts">
                      SMS Alerts
                    </label>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <button className="btn btn-primary">
                  <i className="fas fa-save me-2"></i> Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Alerts