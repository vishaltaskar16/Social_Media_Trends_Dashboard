import React, { useState, useEffect } from 'react'

const RealTimeUpdates = () => {
  const [updates, setUpdates] = useState([])

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      const newUpdate = {
        id: Date.now(),
        message: getRandomUpdate(),
        timestamp: new Date().toLocaleTimeString(),
        type: ['success', 'info', 'warning'][Math.floor(Math.random() * 3)]
      }
      
      setUpdates(prev => [newUpdate, ...prev.slice(0, 4)])
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  const getRandomUpdate = () => {
    const updates = [
      'New trending topic detected: #SustainableTech',
      'YouTube engagement increased by 12%',
      'Instagram Reels views growing rapidly',
      'Twitter mentions of AI topics up 25%',
      'New influencer joined trending topics'
    ]
    return updates[Math.floor(Math.random() * updates.length)]
  }

  const getUpdateIcon = (type) => {
    const icons = {
      success: 'fas fa-check-circle text-success',
      info: 'fas fa-info-circle text-info',
      warning: 'fas fa-exclamation-triangle text-warning'
    }
    return icons[type] || 'fas fa-info-circle text-info'
  }

  return (
    <div className="card border-0">
      <div className="card-body">
        <h5 className="card-title d-flex justify-content-between align-items-center">
          <span>Real-time Updates</span>
          <span className="badge bg-primary">Live</span>
        </h5>
        <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
          {updates.length === 0 ? (
            <div className="text-center text-muted py-3">
              <i className="fas fa-sync fa-spin me-2"></i>
              Monitoring for updates...
            </div>
          ) : (
            updates.map(update => (
              <div key={update.id} className="d-flex align-items-start mb-2 p-2 border-start border-3 border-primary">
                <i className={`${getUpdateIcon(update.type)} me-2 mt-1`}></i>
                <div className="flex-grow-1">
                  <div className="small">{update.message}</div>
                  <small className="text-muted">{update.timestamp}</small>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default RealTimeUpdates