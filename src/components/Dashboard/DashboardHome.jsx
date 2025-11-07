import React, { useState, useEffect } from 'react'
import { dashboardAPI, youtubeAPI } from '../../services/api'
import StatsCard from '../Common/StatsCard'
import PlatformCard from '../Common/PlatformCard'
import TrendItem from '../Common/TrendItem'
import LoadingSpinner from '../Common/LoadingSpinner'

function DashboardHome() {
  const [dashboardData, setDashboardData] = useState(null)
  const [youtubeTrends, setYoutubeTrends] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [overviewResponse, youtubeResponse] = await Promise.all([
        dashboardAPI.getOverview(),
        youtubeAPI.getTrending({ limit: 5 })
      ])

      setDashboardData(overviewResponse.data)
      setYoutubeTrends(youtubeResponse.data.data || [])
    } catch (err) {
      setError('Failed to load dashboard data')
      console.error('Dashboard data error:', err)
    } finally {
      setLoading(false)
    }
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
        <LoadingSpinner size="lg" text="Loading Dashboard..." centered />
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        <h4>Error Loading Dashboard</h4>
        <p>{error}</p>
        <button className="btn btn-primary btn-sm" onClick={loadDashboardData}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Stats Overview */}
      <div className="row mb-4">
        <div className="col-md-3">
          <StatsCard
            icon="fab fa-instagram"
            value={formatNumber(dashboardData?.stats?.instagram?.engagements || 0)}
            label="Instagram Engagements"
            gradient="linear-gradient(135deg, var(--instagram), #C13584)"
          />
        </div>
        <div className="col-md-3">
          <StatsCard
            icon="fab fa-twitter"
            value={formatNumber(dashboardData?.stats?.twitter?.mentions || 0)}
            label="Twitter Mentions"
            gradient="linear-gradient(135deg, var(--twitter), #1A91DA)"
          />
        </div>
        <div className="col-md-3">
          <StatsCard
            icon="fab fa-youtube"
            value={dashboardData?.stats?.youtube?.views || '3.2M'}
            label="YouTube Views"
            gradient="linear-gradient(135deg, var(--youtube), #CC0000)"
          />
        </div>
        <div className="col-md-3">
          <StatsCard
            icon="fab fa-tiktok"
            value={formatNumber(dashboardData?.stats?.tiktok?.views || 0)}
            label="TikTok Views"
            gradient="linear-gradient(135deg, var(--tiktok), #333333)"
          />
        </div>
      </div>

      {/* AI Insights */}
      <div className="ai-insight mb-4">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h4><i className="fas fa-robot me-2"></i>AI Trend Prediction</h4>
            <p className="mb-0">
              <strong>Emerging Trend:</strong> {dashboardData?.aiInsights?.[0] || "Sustainable technology and eco-living content showing 45% growth across platforms. Predicted to peak in 3-5 days."}
            </p>
          </div>
          <div className="col-md-4 text-end">
            <button className="btn btn-light" onClick={loadDashboardData}>
              <i className="fas fa-sync-alt me-2"></i> Refresh Data
            </button>
          </div>
        </div>
      </div>

      {/* Platform Trends */}
      <div className="row">
        {/* Instagram Trends */}
        <div className="col-md-4">
          <PlatformCard platform="instagram" title="Instagram Trends">
            <h6>Top Reels</h6>
            {dashboardData?.trendingContent?.instagram?.map((reel, index) => (
              <TrendItem
                key={reel.rank}
                rank={reel.rank}
                title={reel.hashtag}
                metric={reel.views}
                growth={reel.growth}
              >
                <small className="text-muted">{reel.likes} likes • {reel.shares} shares</small>
              </TrendItem>
            )) || (
              <div className="text-center text-muted py-3">
                <i className="fas fa-exclamation-circle me-2"></i>
                No data available
              </div>
            )}
          </PlatformCard>
        </div>

        {/* Twitter Trends */}
        <div className="col-md-4">
          <PlatformCard platform="twitter" title="Twitter Trends">
            <h6>Viral Topics</h6>
            {dashboardData?.trendingContent?.twitter?.map((tweet, index) => (
              <TrendItem
                key={tweet.rank}
                rank={tweet.rank}
                title={tweet.topic}
                metric={tweet.retweets}
                sentiment={tweet.sentiment}
              >
                <small className="text-muted">{tweet.likes} likes • {tweet.replies} replies</small>
              </TrendItem>
            )) || (
              <div className="text-center text-muted py-3">
                <i className="fas fa-exclamation-circle me-2"></i>
                No data available
              </div>
            )}
          </PlatformCard>
        </div>

        {/* YouTube Trends */}
        <div className="col-md-4">
          <PlatformCard platform="youtube" title="YouTube Trends">
            <h6>Trending Videos</h6>
            {youtubeTrends.length > 0 ? (
              youtubeTrends.slice(0, 5).map((video, index) => (
                <TrendItem
                  key={video.id}
                  rank={index + 1}
                  title={video.title}
                  metric={`${formatNumber(video.statistics?.viewCount)} views`}
                >
                  <small className="text-muted">{video.channelTitle}</small>
                </TrendItem>
              ))
            ) : (
              <div className="text-center text-muted py-3">
                <i className="fas fa-exclamation-circle me-2"></i>
                No YouTube data available
              </div>
            )}
          </PlatformCard>
        </div>
      </div>

      {/* Engagement Rates */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card border-0">
            <div className="card-body">
              <h5 className="card-title">Platform Performance</h5>
              <div className="row text-center">
                <div className="col-md-3">
                  <div className="fw-bold text-primary" style={{ fontSize: '1.5rem' }}>
                    {dashboardData?.stats?.instagram?.engagementRate || '8.2%'}
                  </div>
                  <small className="text-muted">Instagram Engagement</small>
                </div>
                <div className="col-md-3">
                  <div className="fw-bold text-info" style={{ fontSize: '1.5rem' }}>
                    {dashboardData?.stats?.twitter?.engagementRate || '6.7%'}
                  </div>
                  <small className="text-muted">Twitter Engagement</small>
                </div>
                <div className="col-md-3">
                  <div className="fw-bold text-danger" style={{ fontSize: '1.5rem' }}>
                    {dashboardData?.stats?.youtube?.engagementRate || '6.8%'}
                  </div>
                  <small className="text-muted">YouTube Engagement</small>
                </div>
                <div className="col-md-3">
                  <div className="fw-bold text-dark" style={{ fontSize: '1.5rem' }}>
                    {dashboardData?.stats?.tiktok?.engagementRate || '8.9%'}
                  </div>
                  <small className="text-muted">TikTok Engagement</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome