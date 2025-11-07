import React, { useState } from 'react'

const HeaderNotifications = () => {
  const [notifications] = useState([
    {
      id: 1,
      title: 'New trend alert: #AIRevolution',
      time: '5 min ago',
      type: 'trend',
      read: false
    },
    {
      id: 2,
      title: 'YouTube algorithm update detected',
      time: '1 hour ago',
      type: 'update',
      read: false
    },
    {
      id: 3,
      title: 'Weekly report ready for download',
      time: '2 hours ago',
      type: 'report',
      read: true
    }
  ])

  const unreadCount = notifications.filter(n => !n.read).length

  const getNotificationIcon = (type) => {
    const icons = {
      trend: 'fas fa-fire',
      update: 'fas fa-sync',
      report: 'fas fa-file-alt'
    }
    return icons[type] || 'fas fa-bell'
  }

  const getNotificationColor = (type) => {
    const colors = {
      trend: 'text-warning',
      update: 'text-info',
      report: 'text-success'
    }
    return colors[type] || 'text-primary'
  }

  return (
    <div className="dropdown">
      <button 
        className="btn btn-outline-light btn-sm position-relative" 
        type="button" 
        data-bs-toggle="dropdown"
        aria-label="Notifications"
      >
        <i className="fas fa-bell"></i>
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>
      <ul className="dropdown-menu dropdown-menu-end" style={{ minWidth: '300px' }}>
        <li className="dropdown-header d-flex justify-content-between align-items-center">
          <strong>Notifications</strong>
          <span className="badge bg-primary">{notifications.length}</span>
        </li>
        {notifications.map(notification => (
          <li key={notification.id}>
            <a className="dropdown-item" href="#">
              <div className="d-flex align-items-start">
                <i className={`${getNotificationIcon(notification.type)} ${getNotificationColor(notification.type)} me-2 mt-1`}></i>
                <div className="flex-grow-1">
                  <div className="fw-bold small">{notification.title}</div>
                  <small className="text-muted">{notification.time}</small>
                </div>
                {!notification.read && (
                  <span className="badge bg-danger rounded-pill">New</span>
                )}
              </div>
            </a>
          </li>
        ))}
        <li><hr className="dropdown-divider" /></li>
        <li>
          <a className="dropdown-item text-center text-primary" href="#">
            View All Notifications
          </a>
        </li>
      </ul>
    </div>
  )
}

export default HeaderNotifications