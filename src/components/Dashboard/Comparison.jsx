import React, { useState, useEffect } from 'react'
import { Radar, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js'
import { dashboardAPI, analyticsAPI } from '../../services/api'
import LoadingSpinner from '../Common/LoadingSpinner'

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
)

function Comparison() {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram', 'twitter', 'youtube', 'tiktok'])
  const [comparisonData, setComparisonData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadComparisonData()
  }, [timeRange])

  const loadComparisonData = async () => {
    try {
      setLoading(true)
      const [overview, analytics] = await Promise.all([
        dashboardAPI.getOverview(),
        analyticsAPI.getPlatformPerformance()
      ])
      setComparisonData({ overview, analytics })
    } catch (error) {
      console.error('Error loading comparison data:', error)
    } finally {
      setLoading(false)
    }
  }

  const platformStats = {
    instagram: {
      engagements: '245K',
      reach: '3.2M',
      growth: '+12.5%',
      engagementRate: '8.2%',
      topContent: 'Reels',
      avgLikes: '24.5K',
      color: 'var(--instagram)'
    },
    twitter: {
      engagements: '189K',
      reach: '2.8M',
      growth: '+8.3%',
      engagementRate: '6.7%',
      topContent: 'Threads',
      avgLikes: '12.3K',
      color: 'var(--twitter)'
    },
    youtube: {
      engagements: '156K',
      reach: '4.1M',
      growth: '+15.2%',
      engagementRate: '5.4%',
      topContent: 'Shorts',
      avgLikes: '18.7K',
      color: 'var(--youtube)'
    },
    tiktok: {
      engagements: '289K',
      reach: '4.8M',
      growth: '+22.1%',
      engagementRate: '8.9%',
      topContent: 'Viral Videos',
      avgLikes: '45.2K',
      color: 'var(--tiktok)'
    }
  }

  const togglePlatform = (platform) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    )
  }

  const getPlatformIcon = (platform) => {
    const icons = {
      instagram: 'fab fa-instagram',
      twitter: 'fab fa-twitter',
      youtube: 'fab fa-youtube',
      tiktok: 'fab fa-tiktok'
    }
    return icons[platform]
  }

  const getPlatformName = (platform) => {
    return platform.charAt(0).toUpperCase() + platform.slice(1)
  }

  const radarData = {
    labels: ['Engagement Rate', 'Audience Growth', 'Content Reach', 'Video Views', 'User Interaction'],
    datasets: selectedPlatforms.map(platform => ({
      label: getPlatformName(platform),
      data: generateRadarData(platform),
      borderColor: platformStats[platform].color,
      backgroundColor: `${platformStats[platform].color}20`,
      pointBackgroundColor: platformStats[platform].color,
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: platformStats[platform].color
    }))
  }

  const barData = {
    labels: selectedPlatforms.map(getPlatformName),
    datasets: [
      {
        label: 'Engagement Rate (%)',
        data: selectedPlatforms.map(p => parseFloat(platformStats[p].engagementRate)),
        backgroundColor: selectedPlatforms.map(p => platformStats[p].color),
        borderColor: selectedPlatforms.map(p => platformStats[p].color),
        borderWidth: 1
      }
    ]
  }

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return `${context.dataset.label}: ${context.raw}%`
          }
        }
      }
    },
    scales: {
      r: {
        angleLines: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)'
        },
        suggestedMin: 0,
        suggestedMax: 100,
        ticks: {
          stepSize: 20,
          backdropColor: 'transparent'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 15,
        ticks: {
          callback: function(value) {
            return value + '%'
          }
        }
      }
    }
  }

  function generateRadarData(platform) {
    const baseData = {
      instagram: [85, 78, 92, 65, 88],
      twitter: [65, 82, 68, 45, 72],
      youtube: [70, 85, 75, 95, 65],
      tiktok: [90, 95, 85, 80, 92]
    }
    return baseData[platform] || [70, 70, 70, 70, 70]
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <LoadingSpinner size="lg" text="Loading Comparison Data..." centered />
      </div>
    )
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <h2>Platform Comparison</h2>
          <p className="text-muted">Compare performance across different social media platforms</p>
        </div>
        <div className="col-md-6 text-end">
          <div className="d-flex gap-2 justify-content-end">
            <select 
              className="form-select" 
              style={{ width: 'auto' }}
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Platform Selection */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Select Platforms to Compare</h5>
              <div className="d-flex gap-3 flex-wrap">
                {Object.keys(platformStats).map(platform => (
                  <div key={platform} className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`platform-${platform}`}
                      checked={selectedPlatforms.includes(platform)}
                      onChange={() => togglePlatform(platform)}
                    />
                    <label className="form-check-label d-flex align-items-center" htmlFor={`platform-${platform}`}>
                      <i 
                        className={`${getPlatformIcon(platform)} me-2`} 
                        style={{ color: platformStats[platform].color }}
                      ></i>
                      {getPlatformName(platform)}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="trend-chart-container">
            <h5>Platform Performance Radar</h5>
            <Radar data={radarData} options={radarOptions} height={400} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="trend-chart-container">
            <h5>Engagement Rate Comparison</h5>
            <Bar data={barData} options={barOptions} height={400} />
          </div>
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="row mb-4">
        {selectedPlatforms.map(platform => (
          <div key={platform} className="col-md-3 mb-3">
            <div 
              className="platform-card h-100" 
              style={{ 
                borderLeft: `4px solid ${platformStats[platform].color}`,
                background: 'linear-gradient(135deg, #fff, #f8f9fa)'
              }}
            >
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <i 
                    className={`${getPlatformIcon(platform)} platform-icon`} 
                    style={{ color: platformStats[platform].color }}
                  ></i>
                  <h5 className="mb-0">{getPlatformName(platform)}</h5>
                </div>
                <div className="row text-center">
                  <div className="col-6 mb-3">
                    <div className="fw-bold text-primary" style={{ fontSize: '1.3rem' }}>
                      {platformStats[platform].engagements}
                    </div>
                    <small className="text-muted">Engagements</small>
                  </div>
                  <div className="col-6 mb-3">
                    <div className="fw-bold text-success" style={{ fontSize: '1.3rem' }}>
                      {platformStats[platform].growth}
                    </div>
                    <small className="text-muted">Growth</small>
                  </div>
                  <div className="col-6 mb-3">
                    <div className="fw-bold text-info" style={{ fontSize: '1.3rem' }}>
                      {platformStats[platform].reach}
                    </div>
                    <small className="text-muted">Reach</small>
                  </div>
                  <div className="col-6 mb-3">
                    <div className="fw-bold text-warning" style={{ fontSize: '1.3rem' }}>
                      {platformStats[platform].engagementRate}
                    </div>
                    <small className="text-muted">Engagement</small>
                  </div>
                </div>
                <div className="mt-3">
                  <small className="text-muted">Top Content: </small>
                  <span className="fw-bold">{platformStats[platform].topContent}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Comparison Table */}
      <div className="row">
        <div className="col-12">
          <div className="comparison-card">
            <h5 className="mb-4">Detailed Platform Comparison</h5>
            <div className="table-responsive">
              <table className="table comparison-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    {selectedPlatforms.map(platform => (
                      <th key={platform} className="text-center">
                        <i 
                          className={`${getPlatformIcon(platform)} me-1`} 
                          style={{ color: platformStats[platform].color }}
                        ></i>
                        {getPlatformName(platform)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Total Engagements</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center fw-bold">
                        {platformStats[platform].engagements}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Reach</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center fw-bold">
                        {platformStats[platform].reach}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Growth Rate</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center text-success fw-bold">
                        {platformStats[platform].growth}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Engagement Rate</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center fw-bold">
                        {platformStats[platform].engagementRate}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Average Likes</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center fw-bold">
                        {platformStats[platform].avgLikes}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td>Top Content Type</td>
                    {selectedPlatforms.map(platform => (
                      <td key={platform} className="text-center">
                        <span 
                          className="badge" 
                          style={{ 
                            backgroundColor: platformStats[platform].color,
                            color: 'white'
                          }}
                        >
                          {platformStats[platform].topContent}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0 bg-gradient-light">
            <div className="card-body">
              <h5 className="card-title">
                <i className="fas fa-chart-line me-2"></i>
                Performance Insights & Recommendations
              </h5>
              <div className="row">
                <div className="col-md-6">
                  <div className="alert alert-success">
                    <h6>
                      <i className="fas fa-trophy me-2"></i>
                      Top Performer
                    </h6>
                    <p className="mb-0">
                      <strong>TikTok</strong> shows the highest growth rate at 22.1% and excellent engagement at 8.9%. Consider increasing TikTok content production.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="alert alert-warning">
                    <h6>
                      <i className="fas fa-exclamation-triangle me-2"></i>
                      Opportunity Area
                    </h6>
                    <p className="mb-0">
                      <strong>Twitter</strong> has the lowest engagement rate. Consider optimizing content strategy and increasing visual content.
                    </p>
                  </div>
                </div>
              </div>
              <div className="row mt-3">
                <div className="col-md-6">
                  <div className="alert alert-info">
                    <h6>
                      <i className="fas fa-bullseye me-2"></i>
                      Engagement Leader
                    </h6>
                    <p className="mb-0">
                      <strong>Instagram</strong> leads in engagement rate at 8.2%, making it ideal for community building and brand storytelling.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="alert alert-primary">
                    <h6>
                      <i className="fas fa-lightbulb me-2"></i>
                      Strategic Recommendation
                    </h6>
                    <p className="mb-0">
                      Focus on <strong>YouTube Shorts</strong> and <strong>Instagram Reels</strong> for maximum reach and engagement across platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0">
            <div className="card-body text-center">
              <h5 className="card-title mb-3">Comparison Tools</h5>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <button className="btn btn-primary">
                  <i className="fas fa-chart-bar me-2"></i> Generate Comparison Report
                </button>
                <button className="btn btn-success">
                  <i className="fas fa-download me-2"></i> Export Comparison Data
                </button>
                <button className="btn btn-info">
                  <i className="fas fa-sliders-h me-2"></i> Customize Metrics
                </button>
                <button className="btn btn-outline-secondary">
                  <i className="fas fa-share me-2"></i> Share Comparison
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Comparison