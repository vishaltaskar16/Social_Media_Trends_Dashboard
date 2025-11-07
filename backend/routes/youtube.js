import express from 'express';
import { authenticate } from '../middleware/auth.js';
import YouTubeService from '../services/YouTubeService.js';

const router = express.Router();

// Get trending videos
router.get('/trending', authenticate, async (req, res) => {
  try {
    const { region = 'US', limit = 20 } = req.query;
    const videos = await YouTubeService.getTrendingVideos(region, parseInt(limit));
    
    res.json({
      success: true,
      data: videos,
      total: videos.length,
      region,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Search videos
router.get('/search', authenticate, async (req, res) => {
  try {
    const { q, limit = 10 } = req.query;
    
    if (!q) {
      return res.status(400).json({ 
        success: false,
        error: 'Search query is required' 
      });
    }

    const videos = await YouTubeService.searchVideos(q, parseInt(limit));
    
    res.json({
      success: true,
      data: videos,
      total: videos.length,
      query: q,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.message 
    });
  }
});

// Get analytics
router.get('/analytics', authenticate, async (req, res) => {
  try {
    const analytics = YouTubeService.getAnalyticsSummary();
    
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

// Get channel stats
router.get('/channel/:channelId', authenticate, async (req, res) => {
  try {
    const { channelId } = req.params;
    const channelStats = await YouTubeService.getChannelStats(channelId);
    
    if (!channelStats) {
      return res.status(404).json({ 
        success: false,
        error: 'Channel not found' 
      });
    }

    res.json({
      success: true,
      data: channelStats,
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