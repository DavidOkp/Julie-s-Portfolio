import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Headphones,
  Lightbulb,
  Radio,
  Search,
  Share2,
  Video,
  X,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { SocialIcon } from '../components/SocialIcon'
import FeaturedSpotlight from '../components/blog/FeaturedSpotlight'
import ContentCard from '../components/blog/ContentCard'
import CategoryEmptyState from '../components/blog/CategoryEmptyState'
import MediaEmbedModal from '../components/blog/MediaEmbedModal'
import {
  CONTENT_CATEGORIES,
  CONTENT_TYPES,
  SOCIAL_PLATFORM_FILTERS,
  allContentItems,
  mediaAppearances,
  officialChannels,
  podcastEpisodes,
  socialPublications,
  verifiedChannels,
  videoPublications,
} from '../data/contentHub.data'

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState(CONTENT_TYPES.ALL)
  const [activeSocialPlatform, setActiveSocialPlatform] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeEmbed, setActiveEmbed] = useState(null)

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const countsByCategory = useMemo(() => {
    const counts = {
      [CONTENT_TYPES.ALL]: allContentItems.length,
      [CONTENT_TYPES.ARTICLE]: 0,
      [CONTENT_TYPES.SOCIAL]: 0,
      [CONTENT_TYPES.VIDEO]: 0,
      [CONTENT_TYPES.PODCAST]: 0,
      [CONTENT_TYPES.MEDIA]: 0,
    }

    allContentItems.forEach((item) => {
      if (counts[item.contentType] !== undefined) {
        counts[item.contentType] += 1
      }
    })

    return counts
  }, [])

  const featuredItems = useMemo(() => {
    const explicitFeatured = allContentItems.filter((item) => item.featured)
    if (explicitFeatured.length > 0) return explicitFeatured
    return allContentItems.slice(0, 1)
  }, [])

  const leadFeaturedId = featuredItems[0]?.id || null

  const filteredItems = useMemo(() => {
    return allContentItems.filter((item) => {
      if (activeCategory !== CONTENT_TYPES.ALL && item.contentType !== activeCategory) {
        return false
      }

      if (
        activeCategory === CONTENT_TYPES.SOCIAL &&
        activeSocialPlatform !== 'all' &&
        item.platform !== activeSocialPlatform
      ) {
        return false
      }

      if (!normalizedQuery) return true

      const searchableText = [
        item.title,
        item.description,
        item.category,
        item.platform,
        item.organization,
        item.showName,
        item.mediaType,
        ...(item.tags || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchableText.includes(normalizedQuery)
    })
  }, [activeCategory, activeSocialPlatform, normalizedQuery])

  const latestPublications = useMemo(() => {
    if (activeCategory !== CONTENT_TYPES.ALL || normalizedQuery) {
      return filteredItems
    }
    const withoutLead = allContentItems.filter((item) => item.id !== leadFeaturedId)
    return withoutLead.length > 0 ? withoutLead : allContentItems
  }, [activeCategory, normalizedQuery, filteredItems, leadFeaturedId])

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId)
    if (categoryId !== CONTENT_TYPES.SOCIAL) {
      setActiveSocialPlatform('all')
    }
  }

  const handleResetFilters = () => {
    setActiveCategory(CONTENT_TYPES.ALL)
    setActiveSocialPlatform('all')
    setSearchQuery('')
  }

  const handleOpenEmbed = (item, embedUrl) => {
    setActiveEmbed({ item, embedUrl })
  }

  const socialChannels = officialChannels.filter((c) => c.group === 'social')
  const youtubeChannel = officialChannels.find((c) => c.id === 'youtube')
  const podcastChannels = officialChannels.filter((c) => c.group === 'podcast')

  const isAllDefaultView = activeCategory === CONTENT_TYPES.ALL && !normalizedQuery

  const gridClassName =
    activeCategory === CONTENT_TYPES.VIDEO || activeCategory === CONTENT_TYPES.SOCIAL
      ? 'grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3'
      : 'grid grid-cols-1 gap-8 md:grid-cols-2'

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#FDFBF7] px-5 py-12 pb-24 sm:px-6 lg:px-8 dark:bg-[#11100F]">
      <div className="mx-auto max-w-7xl">
        {/* A. Editorial Introduction & Verified Channel Strip */}
        <header className="mb-12 grid items-end gap-8 lg:mb-14 lg:grid-cols-[1fr_auto]">
          <ScrollReveal className="max-w-3xl">
            <h1 className="mb-5 pt-8 text-4xl font-extrabold tracking-tight text-[#1A1412] sm:text-5xl lg:text-6xl dark:text-[#F5F0E9]">
              Executive Perspectives,{' '}
              <span className="font-serif font-normal italic text-[#8C6D58] dark:text-[#B18B70]">
                Publications &amp; Media
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#5C4A3E] sm:text-lg dark:text-[#B8ADA1]">
              A central destination for written articles, social media commentary, video briefings,
              podcasts, and external interviews on healthcare finance, governance, and enterprise growth.
            </p>
          </ScrollReveal>

          {verifiedChannels.length > 0 && (
            <ScrollReveal delay={80} className="flex flex-col items-start gap-2.5 lg:items-end">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C6D58] dark:text-[#B18B70]">
                Official Channels
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {verifiedChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Juliana on ${channel.name}`}
                    title={`${channel.name}${channel.handle ? ` (${channel.handle})` : ''}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E4D8C9] bg-[#F4EFE6] text-[#5C4A3E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8C6D58] hover:bg-[#1A1412] hover:text-[#FDFBF7] dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] dark:hover:border-[#B18B70] dark:hover:bg-[#B18B70] dark:hover:text-[#11100F]"
                  >
                    <SocialIcon name={channel.icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          )}
        </header>

        {/* B. Featured Insights Spotlight (default All Content view) */}
        {isAllDefaultView && (
          <FeaturedSpotlight items={featuredItems} onOpenEmbed={handleOpenEmbed} />
        )}

        {/* C. Unified Content Discovery & Navigation */}
        <section aria-label="Content discovery and filtering" className="mb-12">
          <div className="flex flex-col gap-4 border-y border-[#E3D8CA] py-4 lg:flex-row lg:items-center lg:justify-between dark:border-white/10">
            <div
              role="tablist"
              aria-label="Filter content by category"
              className="flex flex-wrap items-center gap-2"
            >
              {CONTENT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id
                const count = countsByCategory[category.id] || 0

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#1A1412] bg-[#1A1412] text-[#FDFBF7] dark:border-[#B18B70] dark:bg-[#B18B70] dark:text-[#11100F]'
                        : 'border-transparent bg-transparent text-[#5C4A3E] hover:border-[#D9C7B0] hover:bg-[#F4EFE6] hover:text-[#1A1412] dark:text-[#B8ADA1] dark:hover:border-white/10 dark:hover:bg-[#191715] dark:hover:text-[#F5F0E9]'
                    }`}
                  >
                    <span>{category.label}</span>
                    {count > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/15 text-[#FDFBF7] dark:bg-[#11100F]/20 dark:text-[#11100F]'
                            : 'bg-[#EADFCF]/80 text-[#5C4A3E] dark:bg-[#211E1B] dark:text-[#B8ADA1]'
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C6D58] dark:text-[#B18B70]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search insights, topics, media..."
                aria-label="Search publications and media"
                className="w-full rounded-full border border-[#D9C7B0] bg-[#FDFBF7] py-2 pl-10 pr-9 text-xs text-[#1A1412] placeholder:text-[#8C6D58]/80 focus:border-[#8C6D58] focus:outline-none focus:ring-2 focus:ring-[#8C6D58]/20 dark:border-white/10 dark:bg-[#191715] dark:text-[#F5F0E9] dark:placeholder:text-[#B8ADA1]/60 dark:focus:border-[#B18B70]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C6D58] hover:text-[#1A1412] dark:text-[#B8ADA1] dark:hover:text-[#F5F0E9]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Secondary platform filter when exploring Social Media */}
          {activeCategory === CONTENT_TYPES.SOCIAL && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C6D58] dark:text-[#B18B70]">
                Platform:
              </span>
              {SOCIAL_PLATFORM_FILTERS.map((platform) => {
                const isSelected = activeSocialPlatform === platform.id
                return (
                  <button
                    key={platform.id}
                    type="button"
                    onClick={() => setActiveSocialPlatform(platform.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#8C6D58] bg-[#8C6D58] text-[#FDFBF7] dark:border-[#B18B70] dark:bg-[#B18B70] dark:text-[#11100F]'
                        : 'border-[#EADFCF] bg-[#F4EFE6] text-[#5C4A3E] hover:border-[#8C6D58] dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1]'
                    }`}
                  >
                    {platform.id !== 'all' && (
                      <SocialIcon name={platform.id} className="h-3 w-3" />
                    )}
                    <span>{platform.label}</span>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {/* D. Latest Publications / Active Filtered Results */}
        <section aria-labelledby="publications-feed-heading" className="mb-16 sm:mb-20">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h2
                id="publications-feed-heading"
                className="text-2xl font-bold tracking-tight text-[#1A1412] sm:text-3xl dark:text-[#F5F0E9]"
              >
                {normalizedQuery
                  ? `Search Results`
                  : activeCategory === CONTENT_TYPES.ALL
                    ? 'Latest Publications'
                    : CONTENT_CATEGORIES.find((c) => c.id === activeCategory)?.label}
              </h2>
            </div>

            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C6D58] dark:text-[#B18B70]">
              {String(latestPublications.length).padStart(2, '0')}{' '}
              {latestPublications.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          {latestPublications.length > 0 ? (
            <div className={gridClassName}>
              {latestPublications.map((item, index) => (
                <ContentCard
                  key={item.id}
                  item={item}
                  index={index}
                  onOpenEmbed={handleOpenEmbed}
                />
              ))}
            </div>
          ) : normalizedQuery ? (
            <div className="rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-8 text-center sm:p-12 dark:border-white/10 dark:bg-[#191715]">
              <p className="mb-2 text-lg font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                No publications found for &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mb-6 text-sm text-[#5C4A3E] dark:text-[#B8ADA1]">
                Try a broader keyword or reset your filters to view all published insights.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] dark:bg-[#B18B70] dark:text-[#11100F]"
              >
                <span>Reset Search &amp; Filters</span>
              </button>
            </div>
          ) : (
            <CategoryEmptyState
              contentType={activeCategory}
              platformFilter={activeSocialPlatform}
              onReset={activeCategory !== CONTENT_TYPES.ALL ? handleResetFilters : undefined}
            />
          )}

          {/* Dedicated Social Channels Directory when on Social Media tab */}
          {activeCategory === CONTENT_TYPES.SOCIAL && (
            <div className="mt-10">
              <div className="mb-5 flex items-center gap-3">
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#8C6D58] dark:text-[#B18B70]">
                  Social Platforms &amp; Channels
                </h3>
                <span className="h-px flex-1 bg-[#EADFCF] dark:bg-white/10" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {socialChannels.map((channel) => (
                  <div
                    key={channel.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] p-5 transition-all hover:border-[#8C6D58] dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                          <SocialIcon name={channel.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D58] dark:text-[#B18B70]">
                          {channel.url ? 'Active' : 'Pending'}
                        </span>
                      </div>
                      <h4 className="mb-1 text-sm font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                        {channel.name}
                      </h4>
                      <p className="mb-4 text-xs leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                        {channel.focus}
                      </p>
                    </div>

                    {channel.url ? (
                      <a
                        href={channel.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#1A1412] hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                      >
                        <span>{channel.handle || `Open ${channel.name}`}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-medium text-[#8C6D58]/80 dark:text-[#B8ADA1]/70">
                        Profile link to be connected
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* E. Platform-Specific Content Sections & Media Channels (shown on All Content default view) */}
        {isAllDefaultView && (
          <section aria-labelledby="channels-hub-heading" className="mb-16 sm:mb-20">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6D58] dark:text-[#B18B70]">
                  Multi-Format Ecosystem
                </p>
                <h2
                  id="channels-hub-heading"
                  className="text-2xl font-bold tracking-tight text-[#1A1412] sm:text-3xl dark:text-[#F5F0E9]"
                >
                  Explore by Format &amp;{' '}
                  <span className="font-serif font-normal italic text-[#8C6D58] dark:text-[#B18B70]">
                    Platform
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#5C4A3E] sm:text-sm dark:text-[#B8ADA1]">
                Navigate directly to video briefings, audio conversations, social channels, and
                external media engagements without switching websites.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* 1. Video & YouTube Channel Hub */}
              <ScrollReveal
                as="article"
                className="flex flex-col justify-between rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-7 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                      <Video className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
                      {videoPublications.length > 0
                        ? `${videoPublications.length} Videos`
                        : 'YouTube Channel'}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                    Video &amp; YouTube Briefings
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                    Executive commentary, keynotes, recorded presentations, and financial strategy
                    discussions. Videos load on demand so the page remains fast.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(CONTENT_TYPES.VIDEO)}
                    className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] cursor-pointer dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                  >
                    <span>Explore Videos</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {youtubeChannel?.url && (
                    <a
                      href={youtubeChannel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D58] hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
                    >
                      <SocialIcon name="youtube" className="h-3.5 w-3.5" />
                      <span>{youtubeChannel.handle || 'YouTube'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </ScrollReveal>

              {/* 2. Podcasts & Audio Hub */}
              <ScrollReveal
                as="article"
                delay={60}
                className="flex flex-col justify-between rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-7 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                      <Headphones className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
                      {podcastEpisodes.length > 0
                        ? `${podcastEpisodes.length} Episodes`
                        : 'Spotify & Audio'}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                    Podcasts &amp; Audio Conversations
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                    Long-form interviews, guest appearances, and audio reflections on institutional
                    governance, capital allocation, and women in leadership.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(CONTENT_TYPES.PODCAST)}
                    className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] cursor-pointer dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                  >
                    <span>Explore Podcasts</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    {podcastChannels
                      .filter((channel) => Boolean(channel.url))
                      .map((channel) => (
                        <a
                          key={channel.id}
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6D58] hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
                        >
                          <SocialIcon name={channel.icon} className="h-3.5 w-3.5" />
                          <span>{channel.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* 3. Social Media Publications Hub */}
              <ScrollReveal
                as="article"
                delay={110}
                className="flex flex-col justify-between rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-7 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                      <Share2 className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
                      {socialPublications.length > 0
                        ? `${socialPublications.length} Publications`
                        : '5 Social Channels'}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                    Social Media Publications
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                    Structured discovery for publications across LinkedIn, X, Instagram, Facebook,
                    and TikTok—bringing short-form notes and executive threads into one hub.
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {socialChannels.map((channel) =>
                      channel.url ? (
                        <a
                          key={channel.id}
                          href={channel.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-3 py-1.5 text-[11px] font-semibold text-[#1A1412] transition-colors hover:border-[#8C6D58] hover:text-[#8C6D58] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#F5F0E9] dark:hover:border-[#B18B70]"
                        >
                          <SocialIcon name={channel.icon} className="h-3 w-3" />
                          <span>{channel.name}</span>
                          <ArrowUpRight className="h-3 w-3 opacity-70" />
                        </a>
                      ) : (
                        <span
                          key={channel.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[#D9C7B0] px-3 py-1.5 text-[11px] font-medium text-[#8C6D58] dark:border-white/10 dark:text-[#B8ADA1]/70"
                        >
                          <SocialIcon name={channel.icon} className="h-3 w-3" />
                          <span>{channel.name}</span>
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#EADFCF] pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(CONTENT_TYPES.SOCIAL)}
                    className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] cursor-pointer dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                  >
                    <span>Explore Social Feed</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </ScrollReveal>

              {/* 4. Media Appearances & Interviews Hub */}
              <ScrollReveal
                as="article"
                delay={160}
                className="flex flex-col justify-between rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-7 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                      <Radio className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
                      {mediaAppearances.length > 0
                        ? `${mediaAppearances.length} Features`
                        : 'Press & Speaking'}
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                    Media Appearances &amp; Interviews
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                    Television and radio interviews, guest speaking engagements, executive panels,
                    conference presentations, and featured press publications.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange(CONTENT_TYPES.MEDIA)}
                    className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] cursor-pointer dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                  >
                    <span>Explore Media Archive</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C6D58] hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
                  >
                    <span>Press &amp; Speaking</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* F. Stay Connected & Media Inquiries Callout (no non-functional newsletter form) */}
        <ScrollReveal
          as="aside"
          className="relative overflow-hidden rounded-3xl border border-[#382C27] bg-[#1A1412] p-8 text-[#FDFBF7] shadow-xl sm:p-12 dark:border-white/10 dark:bg-[#191715]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full border border-white/[0.07]"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9C7B0] dark:text-[#B18B70]">
                <Lightbulb className="h-3.5 w-3.5" />
                <span>Stay Connected</span>
              </span>
              <h2 className="mb-3 text-2xl font-light leading-snug sm:text-3xl">
                Follow ongoing conversations or invite Juliana for{' '}
                <span className="font-serif italic text-[#D9C7B0] dark:text-[#B18B70]">
                  interviews, panels &amp; advisory.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-[#C2B2A3] dark:text-[#B8ADA1]">
                Connect on official channels for newly published articles, talks, and commentary, or
                reach the Executive Office directly for media and speaking engagements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {officialChannels.find((c) => c.id === 'linkedin')?.url && (
                <a
                  href={officialChannels.find((c) => c.id === 'linkedin').url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A3B34] bg-[#2C221E] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:border-[#8C6D58] hover:bg-[#382C27] dark:border-white/10 dark:bg-[#211E1B]"
                >
                  <SocialIcon name="linkedin" className="h-3.5 w-3.5" />
                  <span>Follow on LinkedIn</span>
                </a>
              )}

              <Link
                to="/contact"
                className="motion-arrow inline-flex items-center gap-2 rounded-full bg-[#8C6D58] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] shadow-md transition-colors hover:bg-[#A3826C] dark:bg-[#B18B70] dark:text-[#11100F] dark:hover:bg-[#C09A7F]"
              >
                <span>Media &amp; Inquiries</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Lazy on-demand media embed modal */}
      <MediaEmbedModal
        item={activeEmbed?.item}
        embedUrl={activeEmbed?.embedUrl}
        onClose={() => setActiveEmbed(null)}
      />
    </div>
  )
}

export default Blog
