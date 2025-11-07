import React, { useState, useEffect } from 'react'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { analyticsAPI, youtubeAPI, trendsAPI } from '../../services/api'
import LoadingSpinner from '../Common/LoadingSpinner'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function Reports() {
  const [reportType, setReportType] = useState('weekly')
  const [dateRange, setDateRange] = useState('last_week')
  const [generating, setGenerating] = useState(false)
  const [analyticsData, setAnalyticsData] = useState(null)
  const [youtubeData, setYoutubeData] = useState(null)
  const [trendsData, setTrendsData] = useState(null)

  useEffect(() => {
    loadReportData()
  }, [reportType])

  const loadReportData = async () => {
    try {
      const [analyticsResponse, youtubeResponse, trendsResponse] = await Promise.all([
        analyticsAPI.getOverview('7d'),
        youtubeAPI.getAnalytics(),
        trendsAPI.getAll()
      ])

      setAnalyticsData(analyticsResponse.data)
      setYoutubeData(youtubeResponse.data)
      setTrendsData(trendsResponse.data)
    } catch (error) {
      console.error('Error loading report data:', error)
    }
  }

  const generateReport = async (templateId) => {
    setGenerating(true)
    try {
      // Simulate report generation
      await new Promise(resolve => setTimeout(resolve, 2000))
      alert(`Report ${templateId} generated successfully!`)
    } catch (error) {
      alert('Error generating report')
    } finally {
      setGenerating(false)
    }
  }

  const scheduleReport = (templateId) => {
    alert(`Scheduling report ${templateId}...`)
  }

  const reportTemplates = [
    {
      id: 1,
      title: 'Weekly Trend Analysis',
      description: 'Comprehensive overview of trending topics and engagement metrics',
      type: 'weekly',
      lastGenerated: '2 hours ago',
      schedule: 'Every Monday',
      icon: 'fas fa-chart-line',
      color: 'primary'
    },
    {
      id: 2,
      title: 'Monthly Performance Report',
      description: 'Detailed analysis of platform performance and audience growth',
      type: 'monthly',
      lastGenerated: '1 week ago',
      schedule: 'First of each month',
      icon: 'fas fa-chart-bar',
      color: 'info'
    },
    {
      id: 3,
      title: 'Competitor Analysis',
      description: 'Comparison with key competitors and market positioning',
      type: 'custom',
      lastGenerated: '3 days ago',
      schedule: 'On demand',
      icon: 'fas fa-users',
      color: 'warning'
    },
    {
      id: 4,
      title: 'Influencer Impact Report',
      description: 'Performance metrics for top influencers in your niche',
      type: 'weekly',
      lastGenerated: '1 day ago',
      schedule: 'Every Friday',
      icon: 'fas fa-user-friends',
      color: 'success'
    },
    {
      id: 5,
      title: 'YouTube Analytics Deep Dive',
      description: 'Detailed YouTube performance and content analysis',
      type: 'custom',
      lastGenerated: '5 hours ago',
      schedule: 'On demand',
      icon: 'fab fa-youtube',
      color: 'danger'
    },
    {
      id: 6,
      title: 'Social Media ROI Report',
      description: 'Return on investment analysis across all platforms',
      type: 'monthly',
      lastGenerated: '2 weeks ago',
      schedule: 'End of month',
      icon: 'fas fa-dollar-sign',
      color: 'secondary'
    }
  ]

  const performanceChartData = {
    labels: ['Instagram', 'Twitter', 'YouTube', 'TikTok', 'LinkedIn'],
    datasets: [
      {
        label: 'Engagement Rate (%)',
        data: [8.2, 6.7, 5.4, 8.9, 4.5],
        backgroundColor: [
          'rgba(225, 48, 108, 0.8)',
          'rgba(29, 161, 242, 0.8)',
          'rgba(255, 0, 0, 0.8)',
          'rgba(0, 0, 0, 0.8)',
          'rgba(10, 102, 194, 0.8)'
        ],
        borderColor: [
          '#E1306C',
          '#1DA1F2',
          '#FF0000',
          '#000000',
          '#0A66C2'
        ],
        borderWidth: 2
      }
    ]
  }

  const growthChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Audience Growth',
        data: [12, 19, 15, 25, 22, 30],
        borderColor: '#4361ee',
        backgroundColor: 'rgba(67, 97, 238, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Engagement Growth',
        data: [8, 12, 10, 18, 20, 25],
        borderColor: '#4cc9f0',
        backgroundColor: 'rgba(76, 201, 240, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <h2>Reports & Analytics</h2>
          <p className="text-muted">Generate and schedule comprehensive reports with advanced insights</p>
        </div>
        <div className="col-md-6 text-end">
          <div className="d-flex gap-2 justify-content-end">
            <select 
              className="form-select" 
              style={{ width: 'auto' }}
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="weekly">Weekly Reports</option>
              <option value="monthly">Monthly Reports</option>
              <option value="custom">Custom Reports</option>
            </select>
            <button className="btn btn-primary" disabled={generating}>
              {generating ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-plus me-2"></i> New Report
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row mb-4">
        <div className="col-md-2">
          <div className="card bg-primary text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-file-alt fa-2x mb-2"></i>
              <h4>24</h4>
              <small>Total Reports</small>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card bg-success text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-check-circle fa-2x mb-2"></i>
              <h4>18</h4>
              <small>Completed</small>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card bg-warning text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-clock fa-2x mb-2"></i>
              <h4>3</h4>
              <small>Scheduled</small>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card bg-info text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-chart-line fa-2x mb-2"></i>
              <h4>12.5%</h4>
              <small>Avg Growth</small>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card bg-danger text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-bolt fa-2x mb-2"></i>
              <h4>3.2s</h4>
              <small>Avg Gen Time</small>
            </div>
          </div>
        </div>
        <div className="col-md-2">
          <div className="card bg-secondary text-white">
            <div className="card-body text-center p-3">
              <i className="fas fa-database fa-2x mb-2"></i>
              <h4>3.2GB</h4>
              <small>Total Size</small>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="trend-chart-container">
            <h5>Platform Performance</h5>
            <Bar 
              data={performanceChartData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    display: false
                  }
                }
              }}
              height={250}
            />
          </div>
        </div>
        <div className="col-md-6">
          <div className="trend-chart-container">
            <h5>Growth Trends</h5>
            <Line 
              data={growthChartData} 
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top'
                  }
                }
              }}
              height={250}
            />
          </div>
        </div>
      </div>

      {/* Report Templates */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title d-flex justify-content-between align-items-center">
                <span>Report Templates</span>
                <span className="badge bg-primary">{reportTemplates.length} Templates</span>
              </h5>
              <div className="row">
                {reportTemplates
                  .filter(template => reportType === 'all' || template.type === reportType)
                  .map(template => (
                    <div key={template.id} className="col-md-6 col-lg-4 mb-4">
                      <div className="report-card h-100">
                        <div className="d-flex align-items-start mb-3">
                          <div className={`bg-${template.color} rounded-circle p-3 me-3`}>
                            <i className={`${template.icon} fa-lg text-white`}></i>
                          </div>
                          <div className="flex-grow-1">
                            <h6 className="mb-1">{template.title}</h6>
                            <small className="text-muted">{template.description}</small>
                          </div>
                        </div>
                        
                        <div className="row mb-3">
                          <div className="col-6">
                            <small className="text-muted">Last Generated</small>
                            <div className="fw-bold small">{template.lastGenerated}</div>
                          </div>
                          <div className="col-6">
                            <small className="text-muted">Schedule</small>
                            <div className="fw-bold small">{template.schedule}</div>
                          </div>
                        </div>

                        <div className="d-flex gap-2">
                          <button 
                            className="btn btn-primary btn-sm flex-fill"
                            onClick={() => generateReport(template.id)}
                            disabled={generating}
                          >
                            {generating ? (
                              <span className="spinner-border spinner-border-sm me-2"></span>
                            ) : (
                              <i className="fas fa-download me-2"></i>
                            )}
                            Generate
                          </button>
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => scheduleReport(template.id)}
                          >
                            <i className="fas fa-clock me-1"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="row">
        <div className="col-12">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title">Recent Reports</h5>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Report Name</th>
                      <th>Type</th>
                      <th>Generated</th>
                      <th>Status</th>
                      <th>Size</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-pdf text-danger me-2"></i>
                          <div>
                            <div className="fw-bold">Weekly_Trend_Analysis_2024_01_15.pdf</div>
                            <small className="text-muted">Comprehensive trend analysis</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-primary">Weekly</span></td>
                      <td>2 hours ago</td>
                      <td><span className="badge bg-success">Completed</span></td>
                      <td>2.4 MB</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary">
                            <i className="fas fa-download"></i>
                          </button>
                          <button className="btn btn-outline-secondary">
                            <i className="fas fa-share"></i>
                          </button>
                          <button className="btn btn-outline-danger">
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <i className="fas fa-file-excel text-success me-2"></i>
                          <div>
                            <div className="fw-bold">Monthly_Performance_Jan_2024.xlsx</div>
                            <small className="text-muted">Platform performance metrics</small>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-info">Monthly</span></td>
                      <td>1 week ago</td>
                      <td><span className="badge bg-success">Completed</span></td>
                      <td>4.1 MB</td>
                      <td>
                        <div className="btn-group btn-group-sm">
                          <button className="btn btn-outline-primary">
                            <i className="fas fa-download"></i>
                          </button>
                          <button className="btn btn-outline-secondary">
                            <i className="fas fa-share"></i>
                          </button>
                          <button className="btn btn-outline-danger">
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Export */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0 bg-light">
            <div className="card-body">
              <h5 className="card-title">Quick Export</h5>
              <div className="d-flex gap-3 flex-wrap">
                <button className="btn btn-outline-primary">
                  <i className="fas fa-file-pdf me-2"></i> Export as PDF
                </button>
                <button className="btn btn-outline-success">
                  <i className="fas fa-file-excel me-2"></i> Export as Excel
                </button>
                <button className="btn btn-outline-info">
                  <i className="fas fa-file-csv me-2"></i> Export as CSV
                </button>
                <button className="btn btn-outline-secondary">
                  <i className="fas fa-chart-bar me-2"></i> Export Charts
                </button>
                <button className="btn btn-outline-warning">
                  <i className="fas fa-image me-2"></i> Export as Image
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports