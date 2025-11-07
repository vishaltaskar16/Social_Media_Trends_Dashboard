import React from 'react'

const TrendItem = ({ 
  rank, 
  title, 
  metric, 
  growth, 
  heat, 
  sentiment,
  children 
}) => {
  const getHeatIndicator = (heatLevel) => {
    const heatClass = {
      high: 'heat-high',
      medium: 'heat-medium',
      low: 'heat-low'
    }[heatLevel] || 'heat-low'

    return <span className={`heat-indicator ${heatClass}`}></span>
  }

  const getSentimentClass = (sentimentType) => {
    return `sentiment-${sentimentType}`
  }

  return (
    <div className="trend-item">
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex align-items-center flex-grow-1">
          <span className={`trend-rank ${rank <= 3 ? 'top-3' : ''}`}>
            {rank}
          </span>
          <div className="flex-grow-1">
            <div className="fw-bold">{title}</div>
            {children}
          </div>
        </div>
        
        <div className="text-end">
          {metric && (
            <div className="fw-bold text-primary">{metric}</div>
          )}
          {growth && (
            <div className={`small ${growth > 0 ? 'text-success' : 'text-danger'}`}>
              <i className={`fas fa-arrow-${growth > 0 ? 'up' : 'down'} me-1`}></i>
              {Math.abs(growth)}%
            </div>
          )}
          {heat && (
            <div className="small text-muted">
              {getHeatIndicator(heat)} {heat}
            </div>
          )}
          {sentiment && (
            <div className={`small ${getSentimentClass(sentiment)}`}>
              <i className={`fas fa-${sentiment === 'positive' ? 'smile' : sentiment === 'negative' ? 'frown' : 'meh'} me-1`}></i>
              {sentiment}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrendItem