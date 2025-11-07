import axios from 'axios'

// YouTube Data API service
const YOUTUBE_API_KEY = 'AIzaSyCgGI7FoIgYlMqAnglKEHl1_ENKcfhcrFQ' // Replace with your actual API key
const YOUTUBE_API_URL = 'https://www.googleapis.com/youtube/v3'

class YouTubeService {
  constructor() {
    this.apiKey = YOUTUBE_API_KEY
  }

  // Get trending videos for a specific region
  async getTrendingVideos(regionCode = 'US', maxResults = 10) {
    try {
      const response = await axios.get(`${YOUTUBE_API_URL}/videos`, {
        params: {
          part: 'snippet,statistics,contentDetails',
          chart: 'mostPopular',
          regionCode: regionCode,
          maxResults: maxResults,
          key: this.apiKey
        }
      })
      return response.data.items
    } catch (error) {
      console.error('Error fetching YouTube trending videos:', error)
      // Return mock data if API fails
      return this.getMockTrendingVideos()
    }
  }

  // Search for videos by keyword
  async searchVideos(query, maxResults = 10) {
    try {
      const response = await axios.get(`${YOUTUBE_API_URL}/search`, {
        params: {
          part: 'snippet',
          q: query,
          type: 'video',
          maxResults: maxResults,
          key: this.apiKey
        }
      })
      return response.data.items
    } catch (error) {
      console.error('Error searching YouTube videos:', error)
      return []
    }
  }

  // Get video statistics
  async getVideoStatistics(videoId) {
    try {
      const response = await axios.get(`${YOUTUBE_API_URL}/videos`, {
        params: {
          part: 'statistics',
          id: videoId,
          key: this.apiKey
        }
      })
      return response.data.items[0]?.statistics || {}
    } catch (error) {
      console.error('Error fetching video statistics:', error)
      return {}
    }
  }

  // Mock data for development/demo
  getMockTrendingVideos() {
    return [
      {
        id: 'mock1',
        snippet: {
          title: 'Sustainable Living Hacks 2024',
          channelTitle: 'Eco Warrior',
          publishedAt: '2024-01-15T10:00:00Z',
          thumbnails: {
            medium: { url: 'https://via.placeholder.com/320x180?text=Sustainable+Living' }
          }
        },
        statistics: {
          viewCount: '2100000',
          likeCount: '125000',
          commentCount: '8900'
        }
      },
      {
        id: 'mock2',
        snippet: {
          title: 'AI Revolution: What You Need to Know',
          channelTitle: 'Tech Insights',
          publishedAt: '2024-01-14T15:30:00Z',
          thumbnails: {
            medium: { url: 'https://via.placeholder.com/320x180?text=AI+Revolution' }
          }
        },
        statistics: {
          viewCount: '1800000',
          likeCount: '98000',
          commentCount: '6700'
        }
      },
      {
        id: 'mock3',
        snippet: {
          title: 'Minimalist Lifestyle for Beginners',
          channelTitle: 'Simple Living',
          publishedAt: '2024-01-13T08:45:00Z',
          thumbnails: {
            medium: { url: 'https://via.placeholder.com/320x180?text=Minimalist+Lifestyle' }
          }
        },
        statistics: {
          viewCount: '1500000',
          likeCount: '87000',
          commentCount: '5400'
        }
      }
    ]
  }

  // Get YouTube analytics summary (mock for now)
  getAnalyticsSummary() {
    return {
      totalViews: '3.2M',
      totalEngagement: '245K',
      averageWatchTime: '12:45',
      subscriberGrowth: '+15.2%',
      topPerformingCategory: 'Technology & Education'
    }
  }
}

export default new YouTubeService()