import { useState, useEffect } from 'react'
import YouTubeService from '../services/youtubeService'

export const useYouTubeData = (regionCode = 'US', maxResults = 10) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        const videos = await YouTubeService.getTrendingVideos(regionCode, maxResults)
        setData(videos)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching YouTube data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [regionCode, maxResults])

  const refetch = async () => {
    try {
      setLoading(true)
      const videos = await YouTubeService.getTrendingVideos(regionCode, maxResults)
      setData(videos)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, refetch }
}