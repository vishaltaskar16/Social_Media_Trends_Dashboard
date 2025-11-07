// Format numbers with commas
export const formatNumber = (num) => {
    if (!num) return '0'
    return parseInt(num).toLocaleString()
  }
  
  // Format percentage
  export const formatPercentage = (value) => {
    return `${parseFloat(value).toFixed(1)}%`
  }
  
  // Get platform color
  export const getPlatformColor = (platform) => {
    const colors = {
      instagram: 'var(--instagram)',
      twitter: 'var(--twitter)',
      youtube: 'var(--youtube)',
      tiktok: 'var(--tiktok)',
      linkedin: 'var(--linkedin)',
      google: 'var(--google)'
    }
    return colors[platform] || 'var(--primary)'
  }
  
  // Get platform icon
  export const getPlatformIcon = (platform) => {
    const icons = {
      instagram: 'fab fa-instagram',
      twitter: 'fab fa-twitter',
      youtube: 'fab fa-youtube',
      tiktok: 'fab fa-tiktok',
      linkedin: 'fab fa-linkedin',
      google: 'fab fa-google'
    }
    return icons[platform] || 'fas fa-globe'
  }
  
  // Generate random data for charts
  export const generateRandomData = (count, min = 0, max = 100) => {
    return Array.from({ length: count }, () => 
      Math.floor(Math.random() * (max - min + 1)) + min
    )
  }
  
  // Calculate growth percentage
  export const calculateGrowth = (current, previous) => {
    if (!previous || previous === 0) return 100
    return ((current - previous) / previous) * 100
  }
  
  // Format date for display
  export const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }
  
  // Debounce function for search
  export const debounce = (func, wait) => {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }