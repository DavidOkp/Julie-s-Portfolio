import { blogPosts } from './blog.data.js'
import { socialLinks } from './social.data.js'

/**
 * Unified Content & Media Hub Architecture
 *
 * Each content format is maintained in its own clean collection below and
 * normalized into `allContentItems` for unified discovery, filtering, and search.
 *
 * IMPORTANT: Do not add fabricated posts, dates, or URLs. Populate each array
 * with verified published links and metadata as content is published.
 */

export const CONTENT_TYPES = {
  ALL: 'all',
  ARTICLE: 'article',
  SOCIAL: 'social',
  VIDEO: 'video',
  PODCAST: 'podcast',
  MEDIA: 'media',
}

export const CONTENT_CATEGORIES = [
  { id: CONTENT_TYPES.ALL, label: 'All Content', shortLabel: 'All' },
  { id: CONTENT_TYPES.ARTICLE, label: 'Articles', shortLabel: 'Articles' },
  { id: CONTENT_TYPES.SOCIAL, label: 'Social Media', shortLabel: 'Social' },
  { id: CONTENT_TYPES.VIDEO, label: 'Videos', shortLabel: 'Videos' },
  { id: CONTENT_TYPES.PODCAST, label: 'Podcasts', shortLabel: 'Podcasts' },
  { id: CONTENT_TYPES.MEDIA, label: 'Interviews & Media', shortLabel: 'Media' },
]

export const SOCIAL_PLATFORM_FILTERS = [
  { id: 'all', label: 'All Platforms' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'x', label: 'X (Twitter)' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'tiktok', label: 'TikTok' },
]

export const PLATFORM_META = {
  article: {
    label: 'Article',
    formatLabel: 'Article',
    iconKey: null,
    actionLabel: 'Read Article',
  },
  linkedin: {
    label: 'LinkedIn',
    formatLabel: 'LinkedIn Publication',
    iconKey: 'linkedin',
    actionLabel: 'View on LinkedIn',
  },
  x: {
    label: 'X (Twitter)',
    formatLabel: 'X Post',
    iconKey: 'x',
    actionLabel: 'View on X',
  },
  instagram: {
    label: 'Instagram',
    formatLabel: 'Instagram Post',
    iconKey: 'instagram',
    actionLabel: 'View on Instagram',
  },
  facebook: {
    label: 'Facebook',
    formatLabel: 'Facebook Post',
    iconKey: 'facebook',
    actionLabel: 'View on Facebook',
  },
  tiktok: {
    label: 'TikTok',
    formatLabel: 'TikTok Video',
    iconKey: 'tiktok',
    actionLabel: 'Watch on TikTok',
  },
  youtube: {
    label: 'YouTube',
    formatLabel: 'YouTube Video',
    iconKey: 'youtube',
    actionLabel: 'Watch on YouTube',
  },
  spotify: {
    label: 'Spotify',
    formatLabel: 'Spotify Podcast',
    iconKey: 'spotify',
    actionLabel: 'Listen on Spotify',
  },
  'apple-podcasts': {
    label: 'Apple Podcasts',
    formatLabel: 'Apple Podcasts',
    iconKey: 'apple-podcasts',
    actionLabel: 'Listen on Apple Podcasts',
  },
  podcast: {
    label: 'Podcast',
    formatLabel: 'Podcast Episode',
    iconKey: 'spotify',
    actionLabel: 'Listen to Episode',
  },
  media: {
    label: 'Media & Press',
    formatLabel: 'Media Appearance',
    iconKey: null,
    actionLabel: 'View Source',
  },
}

const findSocialUrl = (iconKey) =>
  socialLinks.find((item) => item.icon === iconKey)?.url || null

const findSocialHandle = (iconKey) =>
  socialLinks.find((item) => item.icon === iconKey)?.handle || null

/**
 * Verified official channel registry.
 * Channels without verified URLs in `social.data.js` remain `url: null` until configured.
 */
export const officialChannels = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: 'linkedin',
    group: 'social',
    url: findSocialUrl('linkedin'),
    handle: findSocialHandle('linkedin'),
    focus: 'Executive leadership, governance commentary & long-form posts',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: 'youtube',
    group: 'video',
    url: findSocialUrl('youtube'),
    handle: findSocialHandle('youtube'),
    focus: 'Keynotes, financial strategy briefings & executive discussions',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    icon: 'spotify',
    group: 'podcast',
    url: findSocialUrl('spotify'),
    handle: findSocialHandle('spotify'),
    focus: 'Podcast episodes, audio discussions & guest interviews',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    icon: 'x',
    group: 'social',
    url: findSocialUrl('x'),
    handle: findSocialHandle('x'),
    focus: 'Real-time perspectives on finance, SMEs & board leadership',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: 'instagram',
    group: 'social',
    url: findSocialUrl('instagram'),
    handle: findSocialHandle('instagram'),
    focus: 'Visual insights, event highlights & leadership moments',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: 'facebook',
    group: 'social',
    url: null, // Add verified Facebook page URL when available
    handle: null,
    focus: 'Community updates, SME mentorship & public notes',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: 'tiktok',
    group: 'social',
    url: null, // Add verified TikTok profile URL when available
    handle: null,
    focus: 'Short-form financial literacy & founder strategy clips',
  },
  {
    id: 'apple-podcasts',
    name: 'Apple Podcasts',
    icon: 'apple-podcasts',
    group: 'podcast',
    url: null, // Add verified Apple Podcasts show URL when available
    handle: null,
    focus: 'Audio conversations & guest podcast appearances',
  },
]

export const verifiedChannels = officialChannels.filter((channel) => Boolean(channel.url))

/**
 * 1. Articles & Publications
 * Sourced from `src/data/blog.data.js` to preserve full backward compatibility.
 */
export const articlePublications = blogPosts.map((post) => ({
  id: String(post.id),
  slug: post.slug,
  title: post.title,
  description: post.excerpt,
  contentType: CONTENT_TYPES.ARTICLE,
  platform: 'article',
  category: post.category,
  thumbnail: post.featuredImage || null,
  publishedAt: post.date,
  durationOrReadTime: post.readTime,
  author: post.author || {
    name: 'Juliana Onuh, FCCA',
    role: 'Co-Founder & CFO, Deda Hospital Ltd',
  },
  externalUrl: null,
  embedUrl: null,
  featured: Boolean(post.featured),
  status: post.status || 'published',
  tags: post.tags || [],
  sections: post.sections || [],
}))

/**
 * 2. Social Media Publications
 * Populate with verified LinkedIn, X, Instagram, Facebook, or TikTok posts.
 *
 * Example schema:
 * {
 *   id: 'social-linkedin-01',
 *   title: 'Post headline or summary title',
 *   description: 'Short excerpt or caption preview',
 *   platform: 'linkedin', // 'linkedin' | 'x' | 'instagram' | 'facebook' | 'tiktok'
 *   category: 'Leadership',
 *   thumbnail: null, // Optional imported asset or verified image URL
 *   publishedAt: 'Jan 15, 2027',
 *   externalUrl: 'https://www.linkedin.com/posts/...',
 *   embedUrl: null, // Optional verified iframe embed URL (loaded on demand)
 *   featured: false,
 *   status: 'published',
 * }
 */
export const socialPublications = []

/**
 * 3. Video & YouTube Content
 * Populate with verified YouTube videos, keynotes, or recorded presentations.
 *
 * Example schema:
 * {
 *   id: 'video-yt-01',
 *   title: 'Video title',
 *   description: 'Short description of the video or presentation',
 *   platform: 'youtube',
 *   category: 'Financial Strategy',
 *   youtubeId: 'dQw4w9WgXcQ', // Enables automatic thumbnail + click-to-play privacy-enhanced embed
 *   thumbnail: null, // Optional custom thumbnail (overrides YouTube auto-thumbnail)
 *   publishedAt: 'Feb 01, 2027',
 *   duration: '12:45',
 *   externalUrl: 'https://www.youtube.com/watch?v=...',
 *   embedUrl: null, // Optional override; derived automatically from youtubeId / externalUrl
 *   featured: false,
 *   status: 'published',
 * }
 */
export const videoPublications = []

/**
 * 4. Podcasts & Audio Content
 * Populate with verified podcast episodes or guest audio appearances.
 *
 * Example schema:
 * {
 *   id: 'podcast-ep-01',
 *   title: 'Episode title',
 *   description: 'Episode overview and key topics covered',
 *   platform: 'spotify', // 'spotify' | 'apple-podcasts' | 'podcast'
 *   showName: 'Podcast / Show Name',
 *   category: 'Executive Podcast',
 *   thumbnail: null, // Episode or show cover artwork
 *   publishedAt: 'Feb 10, 2027',
 *   duration: '28 min',
 *   externalUrl: 'https://open.spotify.com/episode/...',
 *   spotifyUrl: 'https://open.spotify.com/episode/...',
 *   applePodcastsUrl: null,
 *   embedUrl: null, // Optional Spotify/Apple embed URL (loaded on demand)
 *   featured: false,
 *   status: 'published',
 * }
 */
export const podcastEpisodes = []

/**
 * 5. Media Appearances & Interviews
 * Populate with verified TV/radio interviews, panels, conferences, or press features.
 *
 * Example schema:
 * {
 *   id: 'media-01',
 *   title: 'Interview or Keynote Title',
 *   description: 'Brief summary of the appearance and key themes discussed',
 *   mediaType: 'Panel Discussion', // e.g. 'Television Interview' | 'Radio Interview' | 'Keynote' | 'Panel Discussion' | 'Featured Publication'
 *   organization: 'Media Organization or Conference Name',
 *   category: 'Healthcare Leadership',
 *   thumbnail: null,
 *   publishedAt: 'Mar 04, 2027',
 *   externalUrl: 'https://...',
 *   embedUrl: null,
 *   featured: false,
 *   status: 'published',
 * }
 */
export const mediaAppearances = []

const normalizeCollection = (items, contentType, defaultPlatform) =>
  items
    .filter((item) => (item.status || 'published') === 'published')
    .map((item) => ({
      ...item,
      id: String(item.id),
      contentType,
      platform: item.platform || defaultPlatform,
      durationOrReadTime: item.durationOrReadTime || item.duration || item.readTime || null,
      featured: Boolean(item.featured),
      status: item.status || 'published',
    }))

export const parsePublishedDate = (dateValue) => {
  if (!dateValue) return 0
  const parsed = Date.parse(dateValue)
  return Number.isNaN(parsed) ? 0 : parsed
}

export const allContentItems = [
  ...normalizeCollection(articlePublications, CONTENT_TYPES.ARTICLE, 'article'),
  ...normalizeCollection(socialPublications, CONTENT_TYPES.SOCIAL, 'linkedin'),
  ...normalizeCollection(videoPublications, CONTENT_TYPES.VIDEO, 'youtube'),
  ...normalizeCollection(podcastEpisodes, CONTENT_TYPES.PODCAST, 'spotify'),
  ...normalizeCollection(mediaAppearances, CONTENT_TYPES.MEDIA, 'media'),
].sort((a, b) => parsePublishedDate(b.publishedAt) - parsePublishedDate(a.publishedAt))

export const getArticleBySlug = (slug) =>
  articlePublications.find((article) => article.slug === slug) || null

export const getRelatedContent = (currentItem, limit = 3) => {
  if (!currentItem) return []
  return allContentItems
    .filter((item) => item.id !== currentItem.id)
    .sort((a, b) => {
      const aSameCategory = a.category === currentItem.category ? 1 : 0
      const bSameCategory = b.category === currentItem.category ? 1 : 0
      if (aSameCategory !== bSameCategory) return bSameCategory - aSameCategory
      return parsePublishedDate(b.publishedAt) - parsePublishedDate(a.publishedAt)
    })
    .slice(0, limit)
}

export const extractYouTubeId = (urlOrId) => {
  if (!urlOrId) return null
  if (/^[a-zA-Z0-9_-]{11}$/.test(urlOrId)) return urlOrId
  try {
    const parsed = new URL(urlOrId)
    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.replace('/', '').slice(0, 11) || null
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.searchParams.get('v')) return parsed.searchParams.get('v')
      const match = parsed.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/)
      if (match) return match[2]
    }
  } catch {
    return null
  }
  return null
}

export const getYouTubeEmbedUrl = (item) => {
  if (!item) return null
  if (item.embedUrl) return item.embedUrl
  const videoId = item.youtubeId || extractYouTubeId(item.externalUrl)
  if (!videoId) return null
  return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`
}

export const getYouTubeThumbnail = (item) => {
  if (!item) return null
  if (item.thumbnail) return item.thumbnail
  const videoId = item.youtubeId || extractYouTubeId(item.externalUrl)
  if (!videoId) return null
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}
