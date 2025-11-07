import { getPlatformColor } from './helpers'

export const trendChartConfig = {
  labels: ['6am', '9am', '12pm', '3pm', '6pm', '9pm', '12am'],
  datasets: [
    {
      label: 'Sustainability',
      data: [65, 75, 80, 82, 85, 88, 90],
      borderColor: '#4cc9f0',
      backgroundColor: 'rgba(76, 201, 240, 0.1)',
      tension: 0.3
    },
    {
      label: 'Technology',
      data: [70, 72, 75, 78, 80, 82, 85],
      borderColor: '#4361ee',
      backgroundColor: 'rgba(67, 97, 238, 0.1)',
      tension: 0.3
    },
    {
      label: 'Wellness',
      data: [60, 65, 68, 72, 75, 78, 80],
      borderColor: '#f72585',
      backgroundColor: 'rgba(247, 37, 133, 0.1)',
      tension: 0.3
    }
  ]
}

export const sentimentChartConfig = {
  labels: ['Positive', 'Neutral', 'Negative'],
  datasets: [{
    data: [65, 25, 10],
    backgroundColor: [
      'rgba(40, 167, 69, 0.8)',
      'rgba(108, 117, 125, 0.8)',
      'rgba(220, 53, 69, 0.8)'
    ]
  }]
}

export const platformComparisonConfig = (platforms = ['instagram', 'twitter', 'youtube']) => {
  return {
    labels: ['Engagement', 'Reach', 'Growth', 'Content Quality', 'Trend Impact'],
    datasets: platforms.map(platform => ({
      label: platform.charAt(0).toUpperCase() + platform.slice(1),
      data: generatePlatformData(platform),
      borderColor: getPlatformColor(platform),
      backgroundColor: `rgba(${hexToRgb(getPlatformColor(platform))}, 0.1)`,
      pointBackgroundColor: getPlatformColor(platform)
    }))
  }
}

const generatePlatformData = (platform) => {
  const baseScores = {
    instagram: [85, 78, 72, 80, 75],
    twitter: [65, 82, 68, 70, 88],
    youtube: [70, 75, 80, 85, 65],
    tiktok: [90, 65, 85, 60, 70]
  }
  return baseScores[platform] || [70, 70, 70, 70, 70]
}

const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? 
    `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` 
    : '67, 97, 238'
}

export const engagementChartConfig = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Engagement Rate',
      data: [3.2, 3.5, 3.8, 4.2, 4.5, 4.8],
      borderColor: '#4361ee',
      backgroundColor: 'rgba(67, 97, 238, 0.1)',
      yAxisID: 'y'
    },
    {
      label: 'Audience Growth',
      data: [5, 7, 8, 10, 11, 12.5],
      borderColor: '#4cc9f0',
      backgroundColor: 'rgba(76, 201, 240, 0.1)',
      yAxisID: 'y1'
    }
  ]
}