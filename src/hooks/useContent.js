import { useState, useEffect, useCallback } from 'react'
import { fetchNavigation, fetchHeroContent, fetchFeaturesContent } from '../services/api'

export default function useContent() {
  const [navigation, setNavigation] = useState(null)
  const [hero, setHero] = useState(null)
  const [features, setFeatures] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadContent = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const [navData, heroData, featuresData] = await Promise.all([
        fetchNavigation(),
        fetchHeroContent(),
        fetchFeaturesContent(),
      ])

      setNavigation(navData)
      setHero(heroData)
      setFeatures(featuresData)
    } catch (fetchError) {
      setError(fetchError.message || 'Unable to load page content')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadContent()
  }, [loadContent])

  return {
    navigation,
    hero,
    features,
    loading,
    error,
    retry: loadContent,
  }
}
