// Mock API service for development
class MockApiService {
    constructor() {
      this.delay = 500 // Simulate network delay
    }
  
    async simulateDelay(data) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(data), this.delay)
      })
    }
  
    // Mock authentication
    async login(email, password) {
      await this.simulateDelay(null)
      
      if (email === 'admin@trendpulse.com' && password === 'admin123') {
        return {
          success: true,
          data: {
            token: 'mock-jwt-token',
            user: {
              id: 1,
              name: 'John Doe',
              email: email,
              role: 'admin'
            }
          }
        }
      }
      
      return {
        success: false,
        error: 'Invalid credentials'
      }
    }
  
    // Mock trend data
    async getTrends(platform, timeRange = '24h') {
      const mockTrends = {
        instagram: [
          { id: 1, rank: 1, hashtag: '#SustainableFashion', views: '245K', growth: 42 },
          { id: 2, rank: 2, hashtag: '#HomeWorkouts', views: '198K', growth: 28 },
          { id: 3, rank: 3, hashtag: '#PlantBasedRecipes', views: '167K', growth: 19 },
        ],
        twitter: [
          { id: 1, rank: 1, topic: 'AI Ethics Discussion', retweets: '15K', sentiment: 'positive' },
          { id: 2, rank: 2, topic: 'Space Exploration News', retweets: '12K', sentiment: 'neutral' },
          { id: 3, rank: 3, topic: 'Sustainable Tech', retweets: '9.5K', sentiment: 'positive' },
        ],
        youtube: [
          { id: 1, rank: 1, title: 'Sustainable Living Hacks', views: '2.1M', likes: '125K' },
          { id: 2, rank: 2, title: 'AI Explained Simply', views: '1.8M', likes: '98K' },
          { id: 3, rank: 3, title: 'Minimalist Lifestyle', views: '1.5M', likes: '87K' },
        ]
      }
  
      return await this.simulateDelay({
        success: true,
        data: mockTrends[platform] || []
      })
    }
  
    // Mock analytics data
    async getAnalytics(timeRange = '7d') {
      const mockAnalytics = {
        summary: {
          totalEngagements: '1.2M',
          engagementRate: '8.2%',
          audienceGrowth: '+12.5%',
          reach: '15.2M'
        },
        platforms: {
          instagram: { engagements: '245K', growth: '+8.2%' },
          twitter: { engagements: '189K', growth: '+6.7%' },
          youtube: { engagements: '156K', growth: '+15.2%' }
        }
      }
  
      return await this.simulateDelay({
        success: true,
        data: mockAnalytics
      })
    }
  
    // Mock influencer data
    async getInfluencers(filter = 'all') {
      const mockInfluencers = [
        {
          id: 1,
          name: 'EcoWarrior',
          bio: 'Sustainability Advocate',
          platform: 'instagram',
          followers: '2.4M',
          engagement: '8.2%',
          impact: 'high'
        },
        {
          id: 2,
          name: 'TechGuru',
          bio: 'AI & Tech Reviewer',
          platform: 'youtube',
          followers: '3.1M',
          engagement: '6.7%',
          impact: 'high'
        },
        {
          id: 3,
          name: 'MindfulLiving',
          bio: 'Wellness Coach',
          platform: 'instagram',
          followers: '1.8M',
          engagement: '9.1%',
          impact: 'medium'
        }
      ]
  
      const filtered = filter === 'all' 
        ? mockInfluencers 
        : mockInfluencers.filter(inf => inf.platform === filter)
  
      return await this.simulateDelay({
        success: true,
        data: filtered
      })
    }
  }
  
  export default new MockApiService()