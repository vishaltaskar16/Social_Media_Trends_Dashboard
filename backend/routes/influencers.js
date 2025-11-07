import express from 'express';
import { authenticate } from '../middleware/auth.js';
import MockDataService from '../services/MockDataService.js';

const router = express.Router();

// Get all influencers
router.get('/', authenticate, async (req, res) => {
  try {
    const { platform, category, limit = 20 } = req.query;
    
    let influencers = MockDataService.generateInfluencers();

    // Filter by platform
    if (platform && platform !== 'all') {
      influencers = influencers.filter(inf => inf.platform === platform);
    }

    // Filter by category
    if (category && category !== 'all') {
      influencers = influencers.filter(inf => inf.category.toLowerCase().includes(category.toLowerCase()));
    }

    // Apply limit
    influencers = influencers.slice(0, parseInt(limit));

    res.json({
      success: true,
      data: influencers,
      total: influencers.length,
      filters: { platform, category },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get influencer analytics
router.get('/analytics', authenticate, async (req, res) => {
  try {
    const analytics = {
      summary: {
        totalInfluencers: 248,
        totalReach: '15.2M',
        totalEngagements: '4.8M',
        averageEngagement: 8.2,
        topPlatform: 'Instagram'
      },
      performance: [
        {
          platform: 'Instagram',
          count: 124,
          avgEngagement: 8.2,
          growth: 12.5
        },
        {
          platform: 'YouTube',
          count: 68,
          avgEngagement: 6.7,
          growth: 15.2
        },
        {
          platform: 'TikTok',
          count: 42,
          avgEngagement: 8.9,
          growth: 22.1
        },
        {
          platform: 'Twitter',
          count: 14,
          avgEngagement: 7.4,
          growth: 8.3
        }
      ]
    };

    res.json({
      success: true,
      data: analytics,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

export default router;