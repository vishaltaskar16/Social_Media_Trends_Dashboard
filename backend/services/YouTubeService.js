import axios from 'axios';

class YouTubeService {
  constructor() {
    this.apiKey = process.env.YOUTUBE_API_KEY;
    this.baseURL = 'https://www.googleapis.com/youtube/v3';
  }

  async getTrendingVideos(regionCode = 'US', maxResults = 20) {
    try {
      if (!this.apiKey) {
        return this.getMockTrendingVideos();
      }

      const response = await axios.get(`${this.baseURL}/videos`, {
        params: {
          part: 'snippet,statistics,contentDetails',
          chart: 'mostPopular',
          regionCode,
          maxResults,
          key: this.apiKey
        }
      });

      return this.formatVideoData(response.data.items);
    } catch (error) {
      console.error('YouTube API Error:', error.response?.data || error.message);
      return this.getMockTrendingVideos();
    }
  }

  async searchVideos(query, maxResults = 10) {
    try {
      const response = await axios.get(`${this.baseURL}/search`, {
        params: {
          part: 'snippet',
          q: query,
          type: 'video',
          maxResults,
          key: this.apiKey
        }
      });

      // Get detailed statistics for each video
      const videoIds = response.data.items.map(item => item.id.videoId).join(',');
      const statsResponse = await axios.get(`${this.baseURL}/videos`, {
        params: {
          part: 'statistics,contentDetails',
          id: videoIds,
          key: this.apiKey
        }
      });

      return this.formatSearchResults(response.data.items, statsResponse.data.items);
    } catch (error) {
      console.error('YouTube Search Error:', error.response?.data || error.message);
      return [];
    }
  }

  async getChannelStats(channelId) {
    try {
      const response = await axios.get(`${this.baseURL}/channels`, {
        params: {
          part: 'snippet,statistics',
          id: channelId,
          key: this.apiKey
        }
      });

      return response.data.items[0] || null;
    } catch (error) {
      console.error('YouTube Channel Error:', error.response?.data || error.message);
      return null;
    }
  }

  formatVideoData(videos) {
    return videos.map(video => ({
      id: video.id,
      title: video.snippet.title,
      description: video.snippet.description,
      channelTitle: video.snippet.channelTitle,
      channelId: video.snippet.channelId,
      publishedAt: video.snippet.publishedAt,
      thumbnails: video.snippet.thumbnails,
      statistics: {
        viewCount: parseInt(video.statistics?.viewCount || 0),
        likeCount: parseInt(video.statistics?.likeCount || 0),
        commentCount: parseInt(video.statistics?.commentCount || 0)
      },
      duration: video.contentDetails?.duration,
      categoryId: video.snippet.categoryId
    }));
  }

  formatSearchResults(searchItems, statsItems) {
    const statsMap = new Map(statsItems.map(item => [item.id, item]));
    
    return searchItems.map(item => ({
      id: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      channelId: item.snippet.channelId,
      publishedAt: item.snippet.publishedAt,
      thumbnails: item.snippet.thumbnails,
      statistics: statsMap.get(item.id.videoId)?.statistics || {}
    }));
  }

  getMockTrendingVideos() {
    const mockVideos = [
      {
        id: 'mock1',
        title: 'Sustainable Living Hacks 2024 - Eco Friendly Lifestyle Tips',
        description: 'Learn amazing sustainable living tips and eco-friendly lifestyle changes you can make today!',
        channelTitle: 'Eco Warrior',
        channelId: 'channel1',
        publishedAt: '2024-01-15T10:00:00Z',
        thumbnails: {
          default: { url: 'https://via.placeholder.com/120x90?text=Sustainable+Living' },
          medium: { url: 'https://via.placeholder.com/320x180?text=Sustainable+Living' },
          high: { url: 'https://via.placeholder.com/480x360?text=Sustainable+Living' }
        },
        statistics: {
          viewCount: 2100000,
          likeCount: 125000,
          commentCount: 8900
        },
        duration: 'PT15M30S',
        categoryId: '22'
      },
      {
        id: 'mock2',
        title: 'AI Revolution: What You Need to Know About Artificial Intelligence',
        description: 'Complete guide to understanding AI and how it will change our world in 2024.',
        channelTitle: 'Tech Insights',
        channelId: 'channel2',
        publishedAt: '2024-01-14T15:30:00Z',
        thumbnails: {
          default: { url: 'https://via.placeholder.com/120x90?text=AI+Revolution' },
          medium: { url: 'https://via.placeholder.com/320x180?text=AI+Revolution' },
          high: { url: 'https://via.placeholder.com/480x360?text=AI+Revolution' }
        },
        statistics: {
          viewCount: 1800000,
          likeCount: 98000,
          commentCount: 6700
        },
        duration: 'PT22M15S',
        categoryId: '28'
      },
      {
        id: 'mock3',
        title: 'Minimalist Lifestyle for Beginners - Simple Living Guide',
        description: 'How to start living a minimalist lifestyle and declutter your life for better mental health.',
        channelTitle: 'Simple Living',
        channelId: 'channel3',
        publishedAt: '2024-01-13T08:45:00Z',
        thumbnails: {
          default: { url: 'https://via.placeholder.com/120x90?text=Minimalist+Lifestyle' },
          medium: { url: 'https://via.placeholder.com/320x180?text=Minimalist+Lifestyle' },
          high: { url: 'https://via.placeholder.com/480x360?text=Minimalist+Lifestyle' }
        },
        statistics: {
          viewCount: 1500000,
          likeCount: 87000,
          commentCount: 5400
        },
        duration: 'PT18M45S',
        categoryId: '26'
      },
      {
        id: 'mock4',
        title: 'Web3 Explained - Blockchain, NFTs & Metaverse Simplified',
        description: 'Understanding Web3 technologies and how they will shape the future of the internet.',
        channelTitle: 'Crypto Academy',
        channelId: 'channel4',
        publishedAt: '2024-01-12T14:20:00Z',
        thumbnails: {
          default: { url: 'https://via.placeholder.com/120x90?text=Web3+Explained' },
          medium: { url: 'https://via.placeholder.com/320x180?text=Web3+Explained' },
          high: { url: 'https://via.placeholder.com/480x360?text=Web3+Explained' }
        },
        statistics: {
          viewCount: 1200000,
          likeCount: 75000,
          commentCount: 4200
        },
        duration: 'PT25M10S',
        categoryId: '27'
      },
      {
        id: 'mock5',
        title: 'Mental Health & Mindfulness Meditation Guide 2024',
        description: 'Daily mindfulness practices and meditation techniques for better mental health.',
        channelTitle: 'Mindful Moments',
        channelId: 'channel5',
        publishedAt: '2024-01-11T09:15:00Z',
        thumbnails: {
          default: { url: 'https://via.placeholder.com/120x90?text=Mindfulness+Guide' },
          medium: { url: 'https://via.placeholder.com/320x180?text=Mindfulness+Guide' },
          high: { url: 'https://via.placeholder.com/480x360?text=Mindfulness+Guide' }
        },
        statistics: {
          viewCount: 950000,
          likeCount: 68000,
          commentCount: 3800
        },
        duration: 'PT12M30S',
        categoryId: '22'
      }
    ];

    return mockVideos;
  }

  getAnalyticsSummary() {
    return {
      totalViews: '3.2M',
      totalEngagement: '245K',
      averageWatchTime: '12:45',
      subscriberGrowth: '+15.2%',
      topPerformingCategory: 'Technology & Education',
      engagementRate: '6.8%',
      monthlyGrowth: '+12.3%'
    };
  }
}

export default new YouTubeService();