import express from 'express';
import { authenticate } from '../middleware/auth.js';
import MockDataService from '../services/MockDataService.js';

const router = express.Router();

// Get all trends
router.get('/', authenticate, async (req, res) => {
  try {
    const { platform, timeRange = '24h' } = req.query;
    
    let trends;

    if (platform) {
      switch (platform) {
        case 'instagram':
          trends = MockDataService.generateInstagramData();
          break;
        case 'twitter':
          trends = MockDataService.generateTwitterData();
          break;
        case 'tiktok':
          trends = MockDataService.generateTikTokData();
          break;
        case 'linkedin':
          trends = MockDataService.generateLinkedInData();
          break;
        default:
          return res.status(400).json({ error: 'Invalid platform' });
      }
    } else {
      // Cross-platform trends
      trends = {
        risingTrends: [
          { rank: 1, topic: 'Web3 Development', growth: 325, platforms: ['twitter', 'youtube'] },
          { rank: 2, topic: 'Sustainable Fashion', growth: 278, platforms: ['instagram', 'tiktok'] },
          { rank: 3, topic: 'AI Art Generation', growth: 245, platforms: ['twitter', 'youtube'] },
          { rank: 4, topic: 'Mental Wellness Apps', growth: 198, platforms: ['instagram', 'google'] },
          { rank: 5, topic: 'Remote Work Tools', growth: 167, platforms: ['twitter', 'linkedin'] }
        ],
        sentiment: {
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
      };
    }

    res.json({
      success: true,
      data: trends,
      platform: platform || 'all',
      timeRange,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get trend predictions
router.get('/predictions', authenticate, async (req, res) => {
  try {
    const predictions = {
      upcomingTrends: [
        {
          topic: 'Quantum Computing',
          confidence: 85,
          expectedPeak: '2024-03-15',
          platforms: ['youtube', 'twitter'],
          impact: 'high'
        },
        {
          topic: 'Biohacking',
          confidence: 78,
          expectedPeak: '2024-02-28',
          platforms: ['instagram', 'tiktok'],
          impact: 'medium'
        },
        {
          topic: 'Digital Nomad Lifestyle',
          confidence: 72,
          expectedPeak: '2024-03-10',
          platforms: ['youtube', 'linkedin'],
          impact: 'medium'
        }
      ],
      growthPredictions: [
        { platform: 'TikTok', predictedGrowth: 22.5 },
        { platform: 'YouTube', predictedGrowth: 15.8 },
        { platform: 'Instagram', predictedGrowth: 12.3 },
        { platform: 'Twitter', predictedGrowth: 8.7 }
      ]
    };

    res.json({
      success: true,
      data: predictions,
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