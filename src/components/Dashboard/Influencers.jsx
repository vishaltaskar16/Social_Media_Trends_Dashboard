import React, { useState, useEffect } from 'react'
import { influencersAPI } from '../../services/api'
import LoadingSpinner from '../Common/LoadingSpinner'

function Influencers() {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [influencers, setInfluencers] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadInfluencersData()
  }, [filter])

  const loadInfluencersData = async () => {
    try {
      setLoading(true)
      const params = { platform: filter !== 'all' ? filter : undefined }
      const [influencersResponse, analyticsResponse] = await Promise.all([
        influencersAPI.getAll(params),
        influencersAPI.getAnalytics()
      ])

      setInfluencers(influencersResponse.data.data || [])
      setAnalytics(analyticsResponse.data)
    } catch (error) {
      console.error('Error loading influencers:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.bio.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  const getPlatformIcon = (platform) => {
    const icons = {
      instagram: 'fab fa-instagram',
      twitter: 'fab fa-twitter',
      youtube: 'fab fa-youtube',
      tiktok: 'fab fa-tiktok',
      linkedin: 'fab fa-linkedin'
    }
    return icons[platform] || 'fas fa-user'
  }

  const getPlatformColor = (platform) => {
    const colors = {
      instagram: 'var(--instagram)',
      twitter: 'var(--twitter)',
      youtube: 'var(--youtube)',
      tiktok: 'var(--tiktok)',
      linkedin: 'var(--linkedin)'
    }
    return colors[platform] || 'var(--primary)'
  }

  const getImpactBadge = (impact) => {
    const badges = {
      high: { class: 'bg-danger', label: 'High Impact' },
      medium: { class: 'bg-warning', label: 'Medium Impact' },
      low: { class: 'bg-info', label: 'Low Impact' }
    }
    const badge = badges[impact] || badges.medium
    return <span className={`badge ${badge.class}`}>{badge.label}</span>
  }

  const formatNumber = (num) => {
    if (typeof num === 'number') {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K'
      }
      return num.toString()
    }
    return num
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <LoadingSpinner size="lg" text="Loading Influencers..." centered />
      </div>
    )
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-6">
          <h2>Influencer Network</h2>
          <p className="text-muted">Track top influencers and their performance metrics</p>
        </div>
        <div className="col-md-6">
          <div className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Search influencers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select 
              className="form-select" 
              style={{ width: 'auto' }}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Platforms</option>
              <option value="instagram">Instagram</option>
              <option value="youtube">YouTube</option>
              <option value="twitter">Twitter</option>
              <option value="tiktok">TikTok</option>
            </select>
          </div>
        </div>
      </div>

      {/* Analytics Summary */}
      {analytics && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #6f42c1, #e83e8c)' }}>
              <i className="fas fa-user-friends"></i>
              <h3>{analytics.data?.summary?.totalInfluencers || 0}</h3>
              <p>Tracked Influencers</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #20c997, #0dcaf0)' }}>
              <i className="fas fa-chart-line"></i>
              <h3>{formatNumber(analytics.data?.summary?.totalReach || 0)}</h3>
              <p>Total Reach</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #fd7e14, #ffc107)' }}>
              <i className="fas fa-heart"></i>
              <h3>{formatNumber(analytics.data?.summary?.totalEngagements || 0)}</h3>
              <p>Total Engagements</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stats-card" style={{ background: 'linear-gradient(135deg, #dc3545, #e83e8c)' }}>
              <i className="fas fa-retweet"></i>
              <h3>{analytics.data?.summary?.averageEngagement?.toFixed(1) || '0.0'}%</h3>
              <p>Avg Engagement</p>
            </div>
          </div>
        </div>
      )}

      {/* Influencer Cards */}
      <div className="row">
        {filteredInfluencers.map(influencer => (
          <div key={influencer.id} className="col-md-6 col-lg-4">
            <div className="influencer-card">
              <div 
                className="influencer-img"
                style={{ 
                  background: `linear-gradient(135deg, ${getPlatformColor(influencer.platform)}, #333)` 
                }}
              ></div>
              <div className="card-body">
                <div className="d-flex align-items-start mb-3">
                  <img 
                    src={influencer.avatar} 
                    alt={influencer.name}
                    className="influencer-avatar"
                  />
                  <div className="ms-3 flex-grow-1">
                    <h6 className="mb-1">{influencer.name}</h6>
                    <p className="text-muted small mb-1">{influencer.bio}</p>
                    {getImpactBadge(influencer.impact)}
                  </div>
                  <i 
                    className={getPlatformIcon(influencer.platform)} 
                    style={{ color: getPlatformColor(influencer.platform) }}
                  ></i>
                </div>

                <div className="row text-center">
                  <div className="col-4">
                    <div className="fw-bold">{influencer.followers}</div>
                    <small className="text-muted">Followers</small>
                  </div>
                  <div className="col-4">
                    <div className="fw-bold text-success">{influencer.engagement}</div>
                    <small className="text-muted">Engagement</small>
                  </div>
                  <div className="col-4">
                    <div className="fw-bold text-primary">{influencer.growth}</div>
                    <small className="text-muted">Growth</small>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="progress mb-2" style={{ height: '6px' }}>
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${parseFloat(influencer.engagement)}%`,
                        backgroundColor: getPlatformColor(influencer.platform)
                      }}
                    ></div>
                  </div>
                  <small className="text-muted">Engagement rate</small>
                </div>

                <div className="mt-3 d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary flex-fill">
                    <i className="fas fa-chart-line me-1"></i> Analyze
                  </button>
                  <button className="btn btn-sm btn-outline-success flex-fill">
                    <i className="fas fa-bell me-1"></i> Track
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Platform Performance */}
      {analytics?.data?.performance && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-0">
              <div className="card-body">
                <h5 className="card-title">Platform Performance</h5>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Platform</th>
                        <th>Influencers</th>
                        <th>Avg Engagement</th>
                        <th>Growth</th>
                        <th>Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analytics.data.performance.map((platform, index) => (
                        <tr key={index}>
                          <td>
                            <i 
                              className={`${getPlatformIcon(platform.platform?.toLowerCase())} me-2`}
                              style={{ color: getPlatformColor(platform.platform?.toLowerCase()) }}
                            ></i>
                            {platform.platform}
                          </td>
                          <td>{platform.count}</td>
                          <td>
                            <span className="fw-bold text-success">{platform.avgEngagement}%</span>
                          </td>
                          <td>
                            <span className="fw-bold text-primary">+{platform.growth}%</span>
                          </td>
                          <td>
                            <div className="progress" style={{ height: '8px', width: '100px' }}>
                              <div 
                                className="progress-bar" 
                                style={{ 
                                  width: `${platform.avgEngagement * 10}%`,
                                  backgroundColor: getPlatformColor(platform.platform?.toLowerCase())
                                }}
                              ></div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {filteredInfluencers.length === 0 && !loading && (
        <div className="text-center py-5">
          <i className="fas fa-users fa-3x text-muted mb-3"></i>
          <h5>No influencers found</h5>
          <p className="text-muted">Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  )
}

export default Influencers