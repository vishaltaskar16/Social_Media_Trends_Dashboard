import React from 'react'

const StatsCard = ({ 
  icon, 
  value, 
  label, 
  gradient = 'linear-gradient(135deg, var(--primary), var(--secondary))',
  className = '' 
}) => {
  return (
    <div 
      className={`stats-card ${className}`}
      style={{ background: gradient }}
    >
      <i className={icon}></i>
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  )
}

export default StatsCard