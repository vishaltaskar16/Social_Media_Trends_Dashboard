import React, { useState, useEffect } from 'react'
import { trendsAPI, youtubeAPI } from '../../services/api'
import PlatformCard from '../Common/PlatformCard'
import TrendItem from '../Common/TrendItem'
import LoadingSpinner from '../Common/LoadingSpinner'

function Trends() {
  const [activePlatform, setActivePlatform] = useState('all')
  const [timeRange, setTimeRange] = useState('24h')
  const [trendsData, setTrendsData] = useState(null)
  const [youtubeTrends, setYoutubeTrends] = useState([])
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadTrendsData()
  }, [activePlatform, timeRange])

  useEffect(() => {
    loadPredictions()
  }, [])

  const loadTrendsData = async () => {
    try {
      setLoading(true)
      const params = { timeRange }
      if (activePlatform !== 'all') {
        params.platform = activePlatform
      }

      const [trendsResponse, youtubeResponse] = await Promise.all([
        trendsAPI.getAll(params),
        activePlatform === 'all' || activePlatform === 'youtube' ? 
          youtubeAPI.getTrending({ limit: 10 }) : Promise.resolve({ data: { data: [] } })
      ])

      setTrendsData(trendsResponse.data)
      setYoutubeTrends(youtubeResponse.data.data || [])
    } catch (error) {
      console.error('Error loading trends:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadPredictions = async () => {
    try {
      const response = await trendsAPI.getPredictions()
      setPredictions(response.data)
    } catch (error) {
      console.error('Error loading predictions:', error)
    }
  }

  const platforms = [
    { id: 'all', name: 'All Platforms', icon: 'fas fa-globe' },
    { id: 'instagram', name: 'Instagram', icon: 'fab fa-instagram' },
    { id: 'twitter', name: 'Twitter', icon: 'fab fa-twitter' },
    { id: 'youtube', name: 'YouTube', icon: 'fab fa-youtube' },
    { id: 'tiktok', name: 'TikTok', icon: 'fab fa-tiktok' }
  ]

  const timeRanges = [
    { id: '1h', name: '1 Hour' },
    { id: '24h', name: '24 Hours' },
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' }
  ]

  const getHeatIndicator = (heat) => {
    const heatClass = {
      high: 'heat-high',
      medium: 'heat-medium',
      low: 'heat-low'
    }[heat] || 'heat-low'
    return <span className={`heat-indicator ${heatClass}`}></span>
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

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-8">
          <h2>Trend Analysis</h2>
          <p className="text-muted">Monitor trending topics across all platforms</p>
        </div>
        <div className="col-md-4">
          <div className="d-flex gap-2">
            <select 
              className="form-select" 
              value={activePlatform}
              onChange={(e) => setActivePlatform(e.target.value)}
            >
              {platforms.map(platform => (
                <option key={platform.id} value={platform.id}>
                  {platform.name}
                </option>
              ))}
            </select>
            <select 
              className="form-select" 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              {timeRanges.map(range => (
                <option key={range.id} value={range.id}>
                  {range.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Platform Tabs */}
      <ul className="nav nav-tabs mb-4">
        {platforms.map(platform => (
          <li key={platform.id} className="nav-item">
            <button
              className={`nav-link ${activePlatform === platform.id ? 'active' : ''}`}
              onClick={() => setActivePlatform(platform.id)}
            >
              <i className={`${platform.icon} me-1`}></i> {platform.name}
            </button>
          </li>
        ))}
      </ul>

      {loading ? (
        <div className="text-center py-5">
          <LoadingSpinner size="lg" text="Loading trends..." centered />
        </div>
      ) : (
        <>
          {/* Cross-Platform Trends */}
          {(activePlatform === 'all') && trendsData?.risingTrends && (
            <div className="platform-card mb-4">
              <div className="card-body">
                <h5 className="card-title">Cross-Platform Rising Trends</h5>
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Rank</th>
                        <th>Topic</th>
                        <th>Growth</th>
                        <th>Platforms</th>
                        <th>Impact</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trendsData.risingTrends.map((trend, index) => (
                        <tr key={index}>
                          <td>
                            <span className={`trend-rank ${index < 3 ? 'top-3' : ''}`}>
                              {trend.rank}
                            </span>
                          </td>
                          <td className="fw-bold">{trend.topic}</td>
                          <td className="text-success">
                            <i className="fas fa-arrow-up me-1"></i> {trend.growth}%
                          </td>
                          <td>
                            {trend.platforms.map(platform => (
                              <i 
                                key={platform} 
                                className={`fab fa-${platform} me-1`}
                                style={{ color: `var(--${platform})` }}
                              ></i>
                            ))}
                          </td>
                          <td>
                            <span className={`badge bg-${trend.impact === 'high' ? 'danger' : 'warning'}`}>
                              {trend.impact}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Instagram Trends */}
          {(activePlatform === 'all' || activePlatform === 'instagram') && trendsData?.topReels && (
            <PlatformCard platform="instagram" title="Instagram Trending Hashtags" className="mb-4">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Hashtag</th>
                      <th>Posts</th>
                      <th>Growth</th>
                      <th>Heat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trendsData.topReels.map((hashtag, index) => (
                      <tr key={index}>
                        <td>
                          <span className={`trend-rank ${index < 3 ? 'top-3' : ''}`}>
                            {hashtag.rank}
                          </span>
                        </td>
                        <td className="fw-bold">#{hashtag.hashtag}</td>
                        <td>{formatNumber(hashtag.posts)}</td>
                        <td className="text-success">
                          <i className="fas fa-arrow-up me-1"></i> {hashtag.growth}%
                        </td>
                        <td>
                          {getHeatIndicator(hashtag.heat)} {hashtag.heat.toUpperCase()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PlatformCard>
          )}

          {/* YouTube Trends */}
          {(activePlatform === 'all' || activePlatform === 'youtube') && youtubeTrends.length > 0 && (
            <PlatformCard platform="youtube" title="YouTube Trending Videos" className="mb-4">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Video Title</th>
                      <th>Channel</th>
                      <th>Views</th>
                      <th>Likes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {youtubeTrends.map((video, index) => (
                      <tr key={video.id}>
                        <td>
                          <span className={`trend-rank ${index < 3 ? 'top-3' : ''}`}>
                            {index + 1}
                          </span>
                        </td>
                        <td>
                          <div className="fw-bold" style={{ fontSize: '0.9rem' }}>
                            {video.title}
                          </div>
                        </td>
                        <td>{video.channelTitle}</td>
                        <td>{formatNumber(video.statistics?.viewCount)}</td>
                        <td>{formatNumber(video.statistics?.likeCount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PlatformCard>
          )}

          {/* Trend Predictions */}
          {predictions && (
            <div className="row mt-4">
              <div className="col-12">
                <div className="card border-0 bg-light">
                  <div className="card-body">
                    <h5 className="card-title">
                      <i className="fas fa-crystal-ball me-2"></i>
                      Trend Predictions
                    </h5>
                    <div className="row">
                      {predictions.data?.upcomingTrends?.map((trend, index) => (
                        <div key={index} className="col-md-4 mb-3">
                          <div className="card h-100">
                            <div className="card-body">
                              <h6 className="card-title">{trend.topic}</h6>
                              <div className="mb-2">
                                <span className={`badge bg-${trend.confidence > 80 ? 'success' : trend.confidence > 70 ? 'warning' : 'secondary'}`}>
                                  {trend.confidence}% Confidence
                                </span>
                              </div>
                              <p className="small text-muted mb-2">
                                <strong>Expected Peak:</strong> {new Date(trend.expectedPeak).toLocaleDateString()}
                              </p>
                              <p className="small text-muted mb-2">
                                <strong>Platforms:</strong> {trend.platforms.join(', ')}
                              </p>
                              <p className="small text-muted">
                                <strong>Impact:</strong> 
                                <span className={`badge ms-1 bg-${trend.impact === 'high' ? 'danger' : 'warning'}`}>
                                  {trend.impact}
                                </span>
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Trends