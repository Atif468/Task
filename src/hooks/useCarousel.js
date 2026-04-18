import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

function getItemsPerView(width) {
  if (width >= 1024) return 3
  if (width >= 768) return 2
  return 1
}

export default function useCarousel(itemCount) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(() => getItemsPerView(window.innerWidth))
  const touchStartX = useRef(0)
  const touchDeltaX = useRef(0)

  const maxIndex = useMemo(
    () => Math.max(itemCount - itemsPerView, 0),
    [itemCount, itemsPerView],
  )

  const handleResize = useCallback(() => {
    setItemsPerView(getItemsPerView(window.innerWidth))
  }, [])

  useEffect(() => {
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [handleResize])

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex)
    }
  }, [currentIndex, maxIndex])

  const goPrev = useCallback(() => {
    setCurrentIndex((current) => Math.max(current - 1, 0))
  }, [])

  const goNext = useCallback(() => {
    setCurrentIndex((current) => Math.min(current + 1, maxIndex))
  }, [maxIndex])

  const onTouchStart = useCallback((event) => {
    touchStartX.current = event.touches[0].clientX
    touchDeltaX.current = 0
  }, [])

  const onTouchMove = useCallback((event) => {
    touchDeltaX.current = event.touches[0].clientX - touchStartX.current
  }, [])

  const onTouchEnd = useCallback(() => {
    if (touchDeltaX.current > 60) {
      goPrev()
    } else if (touchDeltaX.current < -60) {
      goNext()
    }
  }, [goNext, goPrev])

  return {
    currentIndex,
    itemsPerView,
    maxIndex,
    goPrev,
    goNext,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  }
}
