import React, { useState, useEffect } from 'react'
import { Line, Bar, Doughnut, Radar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { analyticsAPI, youtubeAPI } from '../../services/api'
import LoadingSpinner from '../Common/LoadingSpinner'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend
)

function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')
  const [analyticsData, setAnalyticsData] = useState(null)
  const [platformPerformance, setPlatformPerformance] = useState(null)
  const [audienceData, setAudienceData] = useState(null)
  const [youtubeAnalytics, setYoutubeAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalyticsData()
  }, [timeRange])

  const loadAnalyticsData = async () => {
    try {
      setLoading(true)
      const [analyticsResponse, performanceResponse, audienceResponse, youtubeResponse] = await Promise.all([
        analyticsAPI.getOverview(timeRange),
        analyticsAPI.getPlatformPerformance(),
        analyticsAPI.getAudienceDemographics(),
        youtubeAPI.getAnalytics()
      ])

      setAnalyticsData(analyticsResponse.data)
      setPlatformPerformance(performanceResponse.data)
      setAudienceData(audienceResponse.data)
      setYoutubeAnalytics(youtubeResponse.data)
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  }

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      r: {
        angleLines: {
          display: true
        },
        suggestedMin: 0,
        suggestedMax: 100
      }
    }
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <LoadingSpinner size="lg" text="Loading Analytics..." centered />
      </div>
    )
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-8">
          <h2>Analytics Dashboard</h2>
          <p className="text-muted">Deep dive into performance metrics and engagement data</p>
        </div>
        <div className="col-md-4 text-end">
          <select 
            className="form-select" 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
        </div>
      </div>

      {/* YouTube Analytics Summary */}
      {youtubeAnalytics && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="platform-card youtube-card">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <i className="fab fa-youtube platform-icon" style={{ color: 'var(--youtube)' }}></i>
                  <h5 className="mb-0">YouTube Analytics Summary</h5>
                </div>
                <div className="row text-center">
                  <div className="col-md-3 mb-3">
                    <h3 className="text-primary">{youtubeAnalytics.data?.totalViews}</h3>
                    <small className="text-muted">Total Views</small>
                  </div>
                  <div className="col-md-3 mb-3">
                    <h3 className="text-success">{youtubeAnalytics.data?.totalEngagement}</h3>
                    <small className="text-muted">Total Engagement</small>
                  </div>
                  <div className="col-md-3 mb-3">
                    <h3 className="text-info">{youtubeAnalytics.data?.averageWatchTime}</h3>
                    <small className="text-muted">Avg Watch Time</small>
                  </div>
                  <div className="col-md-3 mb-3">
                    <h3 className="text-warning">{youtubeAnalytics.data?.subscriberGrowth}</h3>
                    <small className="text-muted">Subscriber Growth</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Row 1 */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="trend-chart-container">
            <h5>Engagement Trends</h5>
            {analyticsData?.data?.engagement && (
              <Line 
                data={analyticsData.data.engagement} 
                options={chartOptions} 
                height={300}
              />
            )}
          </div>
        </div>
        <div className="col-md-4">
          <div className="trend-chart-container">
            <h5>Platform Distribution</h5>
            {analyticsData?.data?.platformDistribution && (
              <Doughnut 
                data={{
                  labels: Object.keys(analyticsData.data.platformDistribution),
                  datasets: [{
                    data: Object.values(analyticsData.data.platformDistribution),
                    backgroundColor: [
                      '#E1306C', '#1DA1F2', '#FF0000', '#000000', '#0A66C2'
                    ]
                  }]
                }} 
                options={chartOptions} 
                height={300}
              />
            )}
          </div>
        </div>
      </div>

      {/* Platform Performance Radar */}
      {platformPerformance && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="trend-chart-container">
              <h5>Platform Performance Comparison</h5>
              <Radar 
                data={{
                  labels: ['Engagement', 'Growth', 'Reach', 'Content Quality'],
                  datasets: platformPerformance.data?.platforms?.map(platform => ({
                    label: platform.name,
                    data: [platform.engagement, platform.growth, platform.reach, platform.score],
                    backgroundColor: `rgba(${getPlatformColor(platform.name).rgb}, 0.2)`,
                    borderColor: getPlatformColor(platform.name).hex,
                    pointBackgroundColor: getPlatformColor(platform.name).hex
                  })) || []
                }}
                options={radarOptions}
                height={300}
              />
            </div>
          </div>
        </div>
      )}

      {/* Audience Demographics */}
      {audienceData && (
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="trend-chart-container">
              <h5>Audience Age Distribution</h5>
              <Bar 
                data={{
                  labels: audienceData.data?.ageGroups?.map(group => group.range) || [],
                  datasets: [{
                    label: 'Percentage',
                    data: audienceData.data?.ageGroups?.map(group => group.percentage) || [],
                    backgroundColor: 'rgba(67, 97, 238, 0.6)'
                  }]
                }}
                options={chartOptions}
                height={250}
              />
            </div>
          </div>
          <div className="col-md-6">
            <div className="trend-chart-container">
              <h5>Audience Interests</h5>
              <Doughnut 
                data={{
                  labels: audienceData.data?.interests?.map(interest => interest.category) || [],
                  datasets: [{
                    data: audienceData.data?.interests?.map(interest => interest.percentage) || [],
                    backgroundColor: [
                      '#4361ee', '#4cc9f0', '#f72585', '#7209b7', '#3a0ca3'
                    ]
                  }]
                }}
                options={chartOptions}
                height={250}
              />
            </div>
          </div>
        </div>
      )}

      {/* Performance Metrics */}
      <div className="row">
        <div className="col-md-6">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title">Key Performance Indicators</h5>
              <div className="list-group list-group-flush">
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Overall Engagement Rate</span>
                  <span className="badge bg-success rounded-pill">
                    {analyticsData?.data?.growthMetrics?.totalEngagement || '8.2%'}
                  </span>
                </div>
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Audience Growth</span>
                  <span className="badge bg-primary rounded-pill">
                    {analyticsData?.data?.growthMetrics?.audienceGrowth || '+12.5%'}
                  </span>
                </div>
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Content Reach</span>
                  <span className="badge bg-info rounded-pill">
                    {analyticsData?.data?.growthMetrics?.contentReach || '+15.3%'}
                  </span>
                </div>
                <div className="list-group-item d-flex justify-content-between align-items-center">
                  <span>Conversion Rate</span>
                  <span className="badge bg-warning rounded-pill">
                    {analyticsData?.data?.growthMetrics?.conversionRate || '+3.7%'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title">Sentiment Analysis</h5>
              {analyticsData?.data?.sentiment && (
                <div className="text-center">
                  <div className="row mb-4">
                    <div className="col-4">
                      <div className="text-success">
                        <h3>{analyticsData.data.sentiment.positive}%</h3>
                        <small>Positive</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="text-warning">
                        <h3>{analyticsData.data.sentiment.neutral}%</h3>
                        <small>Neutral</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="text-danger">
                        <h3>{analyticsData.data.sentiment.negative}%</h3>
                        <small>Negative</small>
                      </div>
                    </div>
                  </div>
                  <div className="progress" style={{ height: '20px' }}>
                    <div 
                      className="progress-bar bg-success" 
                      style={{ width: `${analyticsData.data.sentiment.positive}%` }}
                    ></div>
                    <div 
                      className="progress-bar bg-warning" 
                      style={{ width: `${analyticsData.data.sentiment.neutral}%` }}
                    ></div>
                    <div 
                      className="progress-bar bg-danger" 
                      style={{ width: `${analyticsData.data.sentiment.negative}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper function to get platform colors
function getPlatformColor(platform) {
  const colors = {
    'Instagram': { hex: '#E1306C', rgb: '225, 48, 108' },
    'Twitter': { hex: '#1DA1F2', rgb: '29, 161, 242' },
    'YouTube': { hex: '#FF0000', rgb: '255, 0, 0' },
    'TikTok': { hex: '#000000', rgb: '0, 0, 0' }
  }
  return colors[platform] || { hex: '#4361ee', rgb: '67, 97, 238' }
}

export default Analytics