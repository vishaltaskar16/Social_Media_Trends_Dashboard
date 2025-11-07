// Comprehensive mock data for all platforms
export const trendData = {
    // Instagram data
    instagram: {
      stats: {
        engagements: '245K',
        reach: '3.2M',
        impressions: '8.7M',
        profileVisits: '45K'
      },
      topReels: [
        { rank: 1, hashtag: '#SustainableFashion', views: '245K', likes: '45K', shares: '8.2K' },
        { rank: 2, hashtag: '#HomeWorkouts', views: '198K', likes: '38K', shares: '6.5K' },
        { rank: 3, hashtag: '#PlantBasedRecipes', views: '167K', likes: '32K', shares: '5.8K' },
        { rank: 4, hashtag: '#DigitalDetox', views: '142K', likes: '28K', shares: '4.9K' },
        { rank: 5, hashtag: '#RemoteWorkLife', views: '128K', likes: '25K', shares: '4.2K' }
      ],
      trendingHashtags: [
        { rank: 1, hashtag: 'ClimateAction', posts: '245K', growth: 42, heat: 'high' },
        { rank: 2, hashtag: 'TechForGood', posts: '189K', growth: 28, heat: 'medium' },
        { rank: 3, hashtag: 'Mindfulness', posts: '156K', growth: 19, heat: 'medium' },
        { rank: 4, hashtag: 'ZeroWaste', posts: '142K', growth: 12, heat: 'low' },
        { rank: 5, hashtag: 'RenewableEnergy', posts: '128K', growth: 8, heat: 'low' }
      ],
      topInfluencers: [
        { rank: 1, username: 'eco_warrior', followers: '2.4M', engagement: '8.2%', category: 'Sustainability' },
        { rank: 2, username: 'fit_life', followers: '1.8M', engagement: '7.5%', category: 'Fitness' },
        { rank: 3, username: 'tech_review', followers: '1.5M', engagement: '6.8%', category: 'Technology' }
      ]
    },
  
    // Twitter data
    twitter: {
      stats: {
        mentions: '189K',
        retweets: '45K',
        likes: '89K',
        impressions: '5.2M'
      },
      viralTweets: [
        { rank: 1, topic: 'AI Ethics Discussion', retweets: '15K', likes: '45K', replies: '2.3K' },
        { rank: 2, topic: 'Space Exploration News', retweets: '12K', likes: '38K', replies: '1.8K' },
        { rank: 3, topic: 'Sustainable Tech Innovations', retweets: '9.5K', likes: '32K', replies: '1.5K' },
        { rank: 4, topic: 'Remote Work Tools', retweets: '7.2K', likes: '28K', replies: '1.2K' },
        { rank: 5, topic: 'Digital Wellness Tips', retweets: '6.8K', likes: '25K', replies: '980' }
      ],
      trendingTopics: [
        { rank: 1, topic: '#Web3', tweets: '45K', sentiment: 'positive', score: 78, heat: 'high' },
        { rank: 2, topic: '#Metaverse', tweets: '38K', sentiment: 'neutral', score: 65, heat: 'high' },
        { rank: 3, topic: '#NFTArt', tweets: '32K', sentiment: 'positive', score: 72, heat: 'medium' },
        { rank: 4, topic: '#CryptoNews', tweets: '28K', sentiment: 'negative', score: 45, heat: 'medium' },
        { rank: 5, topic: '#DeFi', tweets: '25K', sentiment: 'positive', score: 68, heat: 'low' }
      ],
      topAccounts: [
        { rank: 1, username: '@tech_thoughts', followers: '890K', engagement: '9.1%', category: 'Technology' },
        { rank: 2, username: '@sustain_talk', followers: '650K', engagement: '8.7%', category: 'Sustainability' },
        { rank: 3, username: '@web3_daily', followers: '520K', engagement: '7.8%', category: 'Web3' }
      ]
    },
  
    // YouTube data
    youtube: {
      stats: {
        views: '3.2M',
        watchTime: '45K hours',
        subscribers: '+25K',
        engagement: '5.4%'
      },
      viralVideos: [
        { rank: 1, title: 'Sustainable Living Hacks', views: '2.1M', likes: '125K', comments: '8.9K' },
        { rank: 2, title: 'AI Explained Simply', views: '1.8M', likes: '98K', comments: '6.7K' },
        { rank: 3, title: 'Minimalist Lifestyle', views: '1.5M', likes: '87K', comments: '5.4K' },
        { rank: 4, title: 'Home Organization Ideas', views: '1.2M', likes: '72K', comments: '4.2K' },
        { rank: 5, title: 'Plant-Based Cooking', views: '980K', likes: '65K', comments: '3.8K' }
      ],
      trendingCategories: [
        { rank: 1, category: 'Sustainability & Eco-living', growth: 56, engagement: '6.2%', heat: 'high' },
        { rank: 2, category: 'Technology & AI', growth: 48, engagement: '5.8%', heat: 'high' },
        { rank: 3, category: 'Personal Finance', growth: 32, engagement: '4.5%', heat: 'medium' },
        { rank: 4, category: 'Mental Health & Wellness', growth: 28, engagement: '5.1%', heat: 'medium' },
        { rank: 5, category: 'Remote Work & Productivity', growth: 19, engagement: '3.8%', heat: 'low' }
      ],
      topChannels: [
        { rank: 1, channel: 'Tech Insights', subscribers: '3.1M', engagement: '6.7%', category: 'Technology' },
        { rank: 2, channel: 'Eco Living', subscribers: '2.4M', engagement: '8.2%', category: 'Sustainability' },
        { rank: 3, channel: 'Mindful Moments', subscribers: '1.8M', engagement: '7.5%', category: 'Wellness' }
      ]
    },
  
    // TikTok data
    tiktok: {
      stats: {
        views: '4.8M',
        likes: '890K',
        shares: '156K',
        engagement: '8.9%'
      },
      viralVideos: [
        { rank: 1, sound: 'Original Sound', views: '2.8M', likes: '450K', shares: '89K' },
        { rank: 2, sound: 'Trending Audio', views: '2.1M', likes: '380K', shares: '72K' },
        { rank: 3, sound: 'Popular Song', views: '1.8M', likes: '320K', shares: '65K' }
      ],
      trendingHashtags: [
        { rank: 1, hashtag: '#fyp', views: '45B', growth: 25, heat: 'high' },
        { rank: 2, hashtag: '#viral', views: '28B', growth: 18, heat: 'high' },
        { rank: 3, hashtag: '#trending', views: '15B', growth: 12, heat: 'medium' }
      ]
    },
  
    // Cross-platform trends
    crossPlatform: {
      risingTrends: [
        { rank: 1, topic: 'Web3 Development', growth: 325, platforms: ['twitter', 'youtube'] },
        { rank: 2, topic: 'Sustainable Fashion', growth: 278, platforms: ['instagram', 'tiktok'] },
        { rank: 3, topic: 'AI Art Generation', growth: 245, platforms: ['twitter', 'youtube'] },
        { rank: 4, topic: 'Mental Wellness Apps', growth: 198, platforms: ['instagram', 'google'] },
        { rank: 5, topic: 'Remote Work Tools', growth: 167, platforms: ['twitter', 'linkedin'] }
      ],
      sentimentAnalysis: {
        positive: 65,
        neutral: 25,
        negative: 10
      },
      geographicTrends: [
        { region: 'United States', share: 42, topTrend: 'Sustainable Tech' },
        { region: 'United Kingdom', share: 18, topTrend: 'AI Ethics' },
        { region: 'India', share: 15, topTrend: 'Remote Work' },
        { region: 'Other', share: 25, topTrend: 'Mixed' }
      ]
    }
  }
  
  // Helper function to get platform data
  export const getPlatformData = (platform) => {
    return trendData[platform] || {}
  }
  
  // Helper function to get cross-platform insights
  export const getCrossPlatformInsights = () => {
    return trendData.crossPlatform
  }