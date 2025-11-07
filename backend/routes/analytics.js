import express from 'express';
import { authenticate } from '../middleware/auth.js';
import MockDataService from '../services/MockDataService.js';

const router = express.Router();

// Get comprehensive analytics
router.get('/overview', authenticate, async (req, res) => {
  try {
    const { timeRange = '7d' } = req.query;
    const analytics = MockDataService.generateAnalyticsData(timeRange);

    res.json({
      success: true,
      data: analytics,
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

// Get platform performance
router.get('/platform-performance', authenticate, async (req, res) => {
  try {
    const performance = {
      platforms: [
        {
          name: 'Instagram',
          engagement: 8.2,
          growth: 12.5,
          reach: 3.2,
          score: 85
        },
        {
          name: 'Twitter',
          engagement: 6.7,
          growth: 8.3,
          reach: 2.8,
          score: 78
        },
        {
          name: 'YouTube',
          engagement: 5.4,
          growth: 15.2,
          reach: 4.1,
          score: 82
        },
        {
          name: 'TikTok',
          engagement: 8.9,
          growth: 22.1,
          reach: 4.8,
          score: 88
        }
      ]
    };

    res.json({
      success: true,
      data: performance,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get audience demographics
router.get('/audience', authenticate, async (req, res) => {
  try {
    const demographics = {
      ageGroups: [
        { range: '18-24', percentage: 35 },
        { range: '25-34', percentage: 28 },
        { range: '35-44', percentage: 20 },
        { range: '45-54', percentage: 12 },
        { range: '55+', percentage: 5 }
      ],
      gender: {
        male: 58,
        female: 42
      },
      locations: [
        { country: 'United States', percentage: 42 },
        { country: 'United Kingdom', percentage: 18 },
        { country: 'India', percentage: 15 },
        { country: 'Canada', percentage: 8 },
        { country: 'Australia', percentage: 7 },
        { country: 'Other', percentage: 10 }
      ],
      interests: [
        { category: 'Technology', percentage: 35 },
        { category: 'Lifestyle', percentage: 25 },
        { category: 'Education', percentage: 20 },
        { category: 'Entertainment', percentage: 15 },
        { category: 'News', percentage: 5 }
      ]
    };

    res.json({
      success: true,
      data: demographics,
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