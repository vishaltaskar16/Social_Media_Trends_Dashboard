import React from 'react'

const PlatformCard = ({ 
  platform, 
  title, 
  children, 
  className = '', 
  actions 
}) => {
  const getPlatformStyles = (platform) => {
    const styles = {
      instagram: {
        borderColor: 'var(--instagram)',
        icon: 'fab fa-instagram',
        color: 'var(--instagram)'
      },
      twitter: {
        borderColor: 'var(--twitter)',
        icon: 'fab fa-twitter',
        color: 'var(--twitter)'
      },
      youtube: {
        borderColor: 'var(--youtube)',
        icon: 'fab fa-youtube',
        color: 'var(--youtube)'
      },
      tiktok: {
        borderColor: 'var(--tiktok)',
        icon: 'fab fa-tiktok',
        color: 'var(--tiktok)'
      },
      linkedin: {
        borderColor: 'var(--linkedin)',
        icon: 'fab fa-linkedin',
        color: 'var(--linkedin)'
      },
      google: {
        borderColor: 'var(--google)',
        icon: 'fab fa-google',
        color: 'var(--google)'
      }
    }
    return styles[platform] || styles.instagram
  }

  const platformStyle = getPlatformStyles(platform)

  return (
    <div className={`platform-card ${platform}-card ${className}`}>
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0">
          <i 
            className={`${platformStyle.icon} platform-icon`}
            style={{ color: platformStyle.color }}
          ></i>
          {title}
        </h5>
        {actions && (
          <div className="platform-actions">
            {actions}
          </div>
        )}
      </div>
      <div className="card-body">
        {children}
      </div>
    </div>
  )
}

export default PlatformCard