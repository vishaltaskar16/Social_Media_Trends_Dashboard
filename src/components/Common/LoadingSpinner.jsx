import React from 'react'

const LoadingSpinner = ({ 
  size = 'md', 
  text = 'Loading...', 
  centered = false 
}) => {
  const sizeClass = {
    sm: 'spinner-border-sm',
    md: '',
    lg: 'spinner-border-lg'
  }[size]

  const wrapperClass = centered ? 'd-flex justify-content-center align-items-center' : ''

  return (
    <div className={wrapperClass}>
      <div className={`spinner-border ${sizeClass} text-primary`} role="status">
        <span className="visually-hidden">{text}</span>
      </div>
      {text && (
        <span className="ms-2 text-muted">{text}</span>
      )}
    </div>
  )
}

export const PageLoader = () => {
  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="text-center">
        <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <h5>Loading TrendPulse Pro...</h5>
      </div>
    </div>
  )
}

export default LoadingSpinner