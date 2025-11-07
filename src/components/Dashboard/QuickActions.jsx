import React from 'react'

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: 'Export Report',
      icon: 'fas fa-download',
      color: 'primary',
      description: 'Download current data as PDF'
    },
    {
      id: 2,
      title: 'Create Alert',
      icon: 'fas fa-bell',
      color: 'success',
      description: 'Set up new trend alert'
    },
    {
      id: 3,
      title: 'Add Influencer',
      icon: 'fas fa-user-plus',
      color: 'info',
      description: 'Track new influencer'
    },
    {
      id: 4,
      title: 'Schedule Report',
      icon: 'fas fa-calendar',
      color: 'warning',
      description: 'Set up automated reports'
    }
  ]

  return (
    <div className="card border-0">
      <div className="card-body">
        <h5 className="card-title">Quick Actions</h5>
        <div className="row">
          {actions.map(action => (
            <div key={action.id} className="col-md-6 mb-3">
              <button className={`btn btn-outline-${action.color} w-100 text-start p-3`}>
                <div className="d-flex align-items-center">
                  <i className={`${action.icon} fa-2x text-${action.color} me-3`}></i>
                  <div>
                    <div className="fw-bold">{action.title}</div>
                    <small className="text-muted">{action.description}</small>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuickActions