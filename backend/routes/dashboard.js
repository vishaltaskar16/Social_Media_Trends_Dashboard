import express from 'express';
import { authenticate } from '../middleware/auth.js';
import MockDataService from '../services/MockDataService.js';
import YouTubeService from '../services/YouTubeService.js';

const router = express.Router();

// Get dashboard overview
router.get('/overview', authenticate, async (req, res) => {
  try {
    const youtubeData = await YouTubeService.getTrendingVideos('US', 5);
    const instagramData = MockDataService.generateInstagramData();
    const twitterData = MockDataService.generateTwitterData();
    const tiktokData = MockDataService.generateTikTokData();

    const overview = {
      stats: {
        instagram: {
          engagements: instagramData.stats.engagements,
          reach: instagramData.stats.reach,
          engagementRate: instagramData.stats.engagementRate
        },
        twitter: {
          mentions: twitterData.stats.mentions,
          engagementRate: twitterData.stats.engagementRate
        },
        youtube: {
          views: '3.2M',
          engagement: '245K',
          engagementRate: '6.8%'
        },
        tiktok: {
          views: tiktokData.stats.views,
          engagementRate: tiktokData.stats.engagementRate
        }
      },
      trendingContent: {
        youtube: youtubeData.slice(0, 3),
        instagram: instagramData.topReels.slice(0, 3),
        twitter: twitterData.viralTweets.slice(0, 3)
      },
      aiInsights: [
        "Sustainable technology topics showing 45% growth across platforms",
        "AI and Web3 discussions expected to peak in next 48 hours",
        "Positive sentiment highest around climate action initiatives"
      ]
    };

    res.json(overview);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get platform-specific data
router.get('/platform/:platform', authenticate, async (req, res) => {
  try {
    const { platform } = req.params;
    let data;

    switch (platform) {
      case 'instagram':
        data = MockDataService.generateInstagramData();
        break;
      case 'twitter':
        data = MockDataService.generateTwitterData();
        break;
      case 'tiktok':
        data = MockDataService.generateTikTokData();
        break;
      case 'linkedin':
        data = MockDataService.generateLinkedInData();
        break;
      case 'youtube':
        data = {
          trending: await YouTubeService.getTrendingVideos('US', 10),
          analytics: YouTubeService.getAnalyticsSummary()
        };
        break;
      default:
        return res.status(400).json({ error: 'Invalid platform' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;