class MockDataService {
    constructor() {
      this.platforms = ['instagram', 'twitter', 'tiktok', 'linkedin'];
    }
  
    generateInstagramData() {
      return {
        stats: {
          engagements: this.randomNumber(200000, 300000),
          reach: this.randomNumber(2500000, 4000000),
          impressions: this.randomNumber(8000000, 10000000),
          profileVisits: this.randomNumber(40000, 60000),
          engagementRate: this.randomNumber(6.5, 9.5, 1)
        },
        topReels: [
          { rank: 1, hashtag: '#SustainableFashion', views: '245K', likes: '45K', shares: '8.2K', growth: 42 },
          { rank: 2, hashtag: '#HomeWorkouts', views: '198K', likes: '38K', shares: '6.5K', growth: 28 },
          { rank: 3, hashtag: '#PlantBasedRecipes', views: '167K', likes: '32K', shares: '5.8K', growth: 19 },
          { rank: 4, hashtag: '#DigitalDetox', views: '142K', likes: '28K', shares: '4.9K', growth: 12 },
          { rank: 5, hashtag: '#RemoteWorkLife', views: '128K', likes: '25K', shares: '4.2K', growth: 8 }
        ],
        trendingHashtags: [
          { rank: 1, hashtag: 'ClimateAction', posts: '245K', growth: 42, heat: 'high' },
          { rank: 2, hashtag: 'TechForGood', posts: '189K', growth: 28, heat: 'medium' },
          { rank: 3, hashtag: 'Mindfulness', posts: '156K', growth: 19, heat: 'medium' },
          { rank: 4, hashtag: 'ZeroWaste', posts: '142K', growth: 12, heat: 'low' },
          { rank: 5, hashtag: 'RenewableEnergy', posts: '128K', growth: 8, heat: 'low' }
        ]
      };
    }
  
    generateTwitterData() {
      return {
        stats: {
          mentions: this.randomNumber(150000, 250000),
          retweets: this.randomNumber(40000, 60000),
          likes: this.randomNumber(80000, 120000),
          impressions: this.randomNumber(4000000, 6000000),
          engagementRate: this.randomNumber(5.5, 8.5, 1)
        },
        viralTweets: [
          { rank: 1, topic: 'AI Ethics Discussion', retweets: '15K', likes: '45K', replies: '2.3K', sentiment: 'positive' },
          { rank: 2, topic: 'Space Exploration News', retweets: '12K', likes: '38K', replies: '1.8K', sentiment: 'neutral' },
          { rank: 3, topic: 'Sustainable Tech Innovations', retweets: '9.5K', likes: '32K', replies: '1.5K', sentiment: 'positive' },
          { rank: 4, topic: 'Remote Work Tools', retweets: '7.2K', likes: '28K', replies: '1.2K', sentiment: 'positive' },
          { rank: 5, topic: 'Digital Wellness Tips', retweets: '6.8K', likes: '25K', replies: '980', sentiment: 'positive' }
        ],
        trendingTopics: [
          { rank: 1, topic: '#Web3', tweets: '45K', sentiment: 'positive', score: 78, heat: 'high' },
          { rank: 2, topic: '#Metaverse', tweets: '38K', sentiment: 'neutral', score: 65, heat: 'high' },
          { rank: 3, topic: '#NFTArt', tweets: '32K', sentiment: 'positive', score: 72, heat: 'medium' },
          { rank: 4, topic: '#CryptoNews', tweets: '28K', sentiment: 'negative', score: 45, heat: 'medium' },
          { rank: 5, topic: '#DeFi', tweets: '25K', sentiment: 'positive', score: 68, heat: 'low' }
        ]
      };
    }
  
    generateTikTokData() {
      return {
        stats: {
          views: this.randomNumber(4000000, 6000000),
          likes: this.randomNumber(800000, 1200000),
          shares: this.randomNumber(150000, 250000),
          engagementRate: this.randomNumber(8.5, 12.5, 1)
        },
        viralVideos: [
          { rank: 1, sound: 'Original Sound', views: '2.8M', likes: '450K', shares: '89K', duration: '15s' },
          { rank: 2, sound: 'Trending Audio', views: '2.1M', likes: '380K', shares: '72K', duration: '21s' },
          { rank: 3, sound: 'Popular Song', views: '1.8M', likes: '320K', shares: '65K', duration: '18s' },
          { rank: 4, sound: 'Viral Sound', views: '1.5M', likes: '280K', shares: '52K', duration: '12s' },
          { rank: 5, sound: 'Original Audio', views: '1.2M', likes: '240K', shares: '45K', duration: '24s' }
        ]
      };
    }
  
    generateLinkedInData() {
      return {
        stats: {
          engagements: this.randomNumber(80000, 150000),
          impressions: this.randomNumber(1200000, 2000000),
          clicks: this.randomNumber(25000, 45000),
          engagementRate: this.randomNumber(4.5, 7.5, 1)
        },
        topPosts: [
          { rank: 1, title: 'AI in Business Transformation', engagements: '12K', comments: '450', shares: '280' },
          { rank: 2, title: 'Remote Work Best Practices', engagements: '9.8K', comments: '380', shares: '210' },
          { rank: 3, title: 'Sustainable Business Models', engagements: '8.5K', comments: '320', shares: '190' },
          { rank: 4, title: 'Digital Marketing Trends 2024', engagements: '7.2K', comments: '280', shares: '165' },
          { rank: 5, title: 'Leadership in Tech Industry', engagements: '6.8K', comments: '240', shares: '150' }
        ]
      };
    }
  
    generateInfluencers() {
      return [
        {
          id: 1,
          name: 'EcoWarrior',
          bio: 'Sustainability Advocate & Environmental Activist',
          platform: 'instagram',
          followers: '2.4M',
          engagement: '8.2%',
          impact: 'high',
          avatar: 'https://i.pravatar.cc/150?img=1',
          growth: '+12.5%',
          category: 'Sustainability'
        },
        {
          id: 2,
          name: 'TechGuru',
          bio: 'AI & Technology Reviewer | Future Tech Insights',
          platform: 'youtube',
          followers: '3.1M',
          engagement: '6.7%',
          impact: 'high',
          avatar: 'https://i.pravatar.cc/150?img=2',
          growth: '+15.2%',
          category: 'Technology'
        },
        {
          id: 3,
          name: 'MindfulLiving',
          bio: 'Wellness Coach & Mental Health Advocate',
          platform: 'instagram',
          followers: '1.8M',
          engagement: '9.1%',
          impact: 'medium',
          avatar: 'https://i.pravatar.cc/150?img=3',
          growth: '+8.7%',
          category: 'Wellness'
        },
        {
          id: 4,
          name: 'Web3Explained',
          bio: 'Blockchain Educator & Crypto Analyst',
          platform: 'twitter',
          followers: '890K',
          engagement: '7.4%',
          impact: 'high',
          avatar: 'https://i.pravatar.cc/150?img=4',
          growth: '+22.3%',
          category: 'Web3'
        },
        {
          id: 5,
          name: 'MinimalistHome',
          bio: 'Lifestyle Creator | Simple Living Advocate',
          platform: 'tiktok',
          followers: '4.2M',
          engagement: '5.8%',
          impact: 'medium',
          avatar: 'https://i.pravatar.cc/150?img=5',
          growth: '+18.6%',
          category: 'Lifestyle'
        }
      ];
    }
  
    generateAlerts() {
      return [
        {
          id: 1,
          type: 'critical',
          title: 'Sudden spike in #AI discussions',
          platform: 'twitter',
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          description: 'Mentions increased by 245% in the last hour across all platforms',
          priority: 'high'
        },
        {
          id: 2,
          type: 'info',
          title: 'New trending topic detected',
          platform: 'instagram',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          description: '#SustainableLiving gaining traction with 15K new posts',
          priority: 'medium'
        },
        {
          id: 3,
          type: 'warning',
          title: 'Engagement drop detected',
          platform: 'youtube',
          timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
          description: 'Views decreased by 15% on tech content in last 24 hours',
          priority: 'medium'
        }
      ];
    }
  
    generateAnalyticsData(timeRange = '7d') {
      const timeLabels = this.generateTimeLabels(timeRange);
      
      return {
        engagement: {
          labels: timeLabels,
          datasets: [
            {
              label: 'Instagram',
              data: this.generateRandomArray(timeLabels.length, 60, 90),
              borderColor: '#E1306C',
              backgroundColor: 'rgba(225, 48, 108, 0.1)'
            },
            {
              label: 'Twitter',
              data: this.generateRandomArray(timeLabels.length, 45, 75),
              borderColor: '#1DA1F2',
              backgroundColor: 'rgba(29, 161, 242, 0.1)'
            },
            {
              label: 'YouTube',
              data: this.generateRandomArray(timeLabels.length, 50, 80),
              borderColor: '#FF0000',
              backgroundColor: 'rgba(255, 0, 0, 0.1)'
            }
          ]
        },
        sentiment: {
          positive: 65,
          neutral: 25,
          negative: 10
        },
        platformDistribution: {
          instagram: 35,
          twitter: 25,
          youtube: 20,
          tiktok: 15,
          linkedin: 5
        },
        growthMetrics: {
          totalEngagement: '+12.5%',
          audienceGrowth: '+8.2%',
          contentReach: '+15.3%',
          conversionRate: '+3.7%'
        }
      };
    }
  
    generateTimeLabels(timeRange) {
      switch (timeRange) {
        case '24h':
          return ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'];
        case '7d':
          return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        case '30d':
          return ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
        default:
          return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      }
    }
  
    generateRandomArray(length, min, max) {
      return Array.from({ length }, () => this.randomNumber(min, max));
    }
  
    randomNumber(min, max, decimals = 0) {
      const value = Math.random() * (max - min) + min;
      return decimals === 0 ? Math.round(value) : parseFloat(value.toFixed(decimals));
    }
  }
  
  export default new MockDataService();