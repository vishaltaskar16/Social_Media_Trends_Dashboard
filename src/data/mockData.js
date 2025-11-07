// Mock data for social media platforms
export const mockData = {
    instagram: {
      topReels: [
        { rank: 1, hashtag: '#SustainableFashion', views: '245K' },
        { rank: 2, hashtag: '#HomeWorkouts', views: '198K' },
        { rank: 3, hashtag: '#PlantBasedRecipes', views: '167K' },
        { rank: 4, hashtag: '#DigitalDetox', views: '142K' },
        { rank: 5, hashtag: '#RemoteWorkLife', views: '128K' }
      ],
      trendingHashtags: [
        { rank: 1, hashtag: '#ClimateAction', growth: '42%', heat: 'high' },
        { rank: 2, hashtag: '#TechForGood', growth: '28%', heat: 'medium' },
        { rank: 3, hashtag: '#Mindfulness', growth: '19%', heat: 'medium' },
        { rank: 4, hashtag: '#ZeroWaste', growth: '12%', heat: 'low' },
        { rank: 5, hashtag: '#RenewableEnergy', growth: '8%', heat: 'low' }
      ]
    },
    twitter: {
      viralTweets: [
        { rank: 1, topic: 'AI Ethics Discussion', retweets: '15K' },
        { rank: 2, topic: 'Space Exploration News', retweets: '12K' },
        { rank: 3, topic: 'Sustainable Tech Innovations', retweets: '9.5K' },
        { rank: 4, topic: 'Remote Work Tools', retweets: '7.2K' },
        { rank: 5, topic: 'Digital Wellness Tips', retweets: '6.8K' }
      ],
      trendingTopics: [
        { rank: 1, topic: '#Web3', sentiment: 'positive', score: '78%', heat: 'high' },
        { rank: 2, topic: '#Metaverse', sentiment: 'neutral', score: '65%', heat: 'high' },
        { rank: 3, topic: '#NFTArt', sentiment: 'positive', score: '72%', heat: 'medium' },
        { rank: 4, topic: '#CryptoNews', sentiment: 'negative', score: '45%', heat: 'medium' },
        { rank: 5, topic: '#DeFi', sentiment: 'positive', score: '68%', heat: 'low' }
      ]
    },
    youtube: {
      viralVideos: [
        { rank: 1, title: 'Sustainable Living Hacks', views: '2.1M' },
        { rank: 2, title: 'AI Explained Simply', views: '1.8M' },
        { rank: 3, title: 'Minimalist Lifestyle', views: '1.5M' },
        { rank: 4, title: 'Home Organization Ideas', views: '1.2M' },
        { rank: 5, title: 'Plant-Based Cooking', views: '980K' }
      ],
      trendingCategories: [
        { rank: 1, category: 'Sustainability & Eco-living', growth: '56%', heat: 'high' },
        { rank: 2, category: 'Technology & AI', growth: '48%', heat: 'high' },
        { rank: 3, category: 'Personal Finance', growth: '32%', heat: 'medium' },
        { rank: 4, category: 'Mental Health & Wellness', growth: '28%', heat: 'medium' },
        { rank: 5, category: 'Remote Work & Productivity', growth: '19%', heat: 'low' }
      ]
    },
    stats: {
      instagram: { engagements: '245K' },
      twitter: { mentions: '189K' },
      youtube: { views: '3.2M' },
      google: { searches: '56K' }
    }
  }
  
  export const influencers = [
    {
      id: 1,
      name: 'EcoWarrior',
      bio: 'Sustainability Advocate',
      platform: 'instagram',
      followers: '2.4M',
      engagement: '8.2%',
      impact: 'high',
      avatar: 'https://i.pravatar.cc/40?img=1'
    },
    {
      id: 2,
      name: 'TechGuru',
      bio: 'AI & Tech Reviewer',
      platform: 'youtube',
      followers: '3.1M',
      engagement: '6.7%',
      impact: 'high',
      avatar: 'https://i.pravatar.cc/40?img=2'
    },
    {
      id: 3,
      name: 'MindfulLiving',
      bio: 'Wellness Coach',
      platform: 'instagram',
      followers: '1.8M',
      engagement: '9.1%',
      impact: 'medium',
      avatar: 'https://i.pravatar.cc/40?img=3'
    },
    {
      id: 4,
      name: 'FinanceExpert',
      bio: 'Investment Advisor',
      platform: 'youtube',
      followers: '2.9M',
      engagement: '5.8%',
      impact: 'medium',
      avatar: 'https://i.pravatar.cc/40?img=4'
    },
    {
      id: 5,
      name: 'DigitalNomad',
      bio: 'Remote Work Lifestyle',
      platform: 'twitter',
      followers: '1.2M',
      engagement: '7.4%',
      impact: 'medium',
      avatar: 'https://i.pravatar.cc/40?img=5'
    }
  ]
  
  export const alerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Sudden spike in #AI discussions',
      platform: 'twitter',
      timestamp: '2 minutes ago',
      description: 'Mentions increased by 245% in the last hour'
    },
    {
      id: 2,
      type: 'info',
      title: 'New trending topic detected',
      platform: 'instagram',
      timestamp: '15 minutes ago',
      description: '#SustainableLiving gaining traction'
    },
    {
      id: 3,
      type: 'warning',
      title: 'Engagement drop detected',
      platform: 'youtube',
      timestamp: '1 hour ago',
      description: 'Views decreased by 15% on tech content'
    }
  ]