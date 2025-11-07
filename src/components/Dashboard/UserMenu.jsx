import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const UserMenu = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="dropdown">
      <button 
        className="btn btn-outline-light btn-sm dropdown-toggle" 
        type="button" 
        data-bs-toggle="dropdown"
        aria-label="User menu"
      >
        <i className="fas fa-user-circle me-1"></i> {user?.name}
      </button>
      <ul className="dropdown-menu dropdown-menu-end">
        <li className="dropdown-header">
          <small>Signed in as</small>
          <div className="fw-bold">{user?.email}</div>
        </li>
        <li><hr className="dropdown-divider" /></li>
        <li>
          <a className="dropdown-item" href="#">
            <i className="fas fa-user me-2"></i>Profile
          </a>
        </li>
        <li>
          <a className="dropdown-item" href="#">
            <i className="fas fa-cog me-2"></i>Settings
          </a>
        </li>
        <li><hr className="dropdown-divider" /></li>
        <li>
          <button className="dropdown-item" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-2"></i>Logout
          </button>
        </li>
      </ul>
    </div>
  )
}

export default UserMenu