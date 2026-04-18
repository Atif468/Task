const contentUrl = new URL('../data/content.json', import.meta.url)

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const randomDelay = () => 1000 + Math.random() * 500

async function loadContent() {
  const response = await fetch(contentUrl)
  if (!response.ok) {
    throw new Error('Failed to load content')
  }

  return response.json()
}

export async function fetchNavigation() {
  await delay(randomDelay())
  const content = await loadContent()
  return content.navigation
}

export async function fetchHeroContent() {
  await delay(randomDelay())
  const content = await loadContent()
  return content.hero
}

export async function fetchFeaturesContent() {
  await delay(randomDelay())
  const content = await loadContent()
  return content.featuresSection
}
