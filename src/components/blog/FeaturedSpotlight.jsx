import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Calendar, Clock, Headphones, Play } from 'lucide-react'
import ScrollReveal from '../ScrollReveal'
import FormatBadge from './FormatBadge'
import {
  CONTENT_TYPES,
  PLATFORM_META,
  getYouTubeEmbedUrl,
  getYouTubeThumbnail,
} from '../../data/contentHub.data'

const FeaturedSpotlight = ({ items = [], onOpenEmbed }) => {
  if (!items.length) return null

  const [leadItem, ...secondaryItems] = items

  const renderLeadAction = (item) => {
    const meta = PLATFORM_META[item.platform] || PLATFORM_META.article

    if (item.contentType === CONTENT_TYPES.ARTICLE && item.slug) {
      return (
        <Link
          to={`/blog/${item.slug}`}
          className="motion-arrow inline-flex items-center gap-2.5 rounded-full bg-[#FDFBF7] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1412] shadow-lg transition-colors hover:bg-[#EADFCF]"
        >
          <span>Read Full Article</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      )
    }

    const embedUrl =
      item.contentType === CONTENT_TYPES.VIDEO
        ? getYouTubeEmbedUrl(item)
        : item.embedUrl || null

    if (embedUrl && onOpenEmbed) {
      return (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenEmbed(item, embedUrl)}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#FDFBF7] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1412] shadow-lg transition-colors hover:bg-[#EADFCF]"
          >
            {item.contentType === CONTENT_TYPES.PODCAST ? (
              <Headphones className="h-4 w-4" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span>
              {item.contentType === CONTENT_TYPES.PODCAST ? 'Listen Now' : 'Watch Video'}
            </span>
          </button>
          {item.externalUrl && (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D9C7B0] transition-colors hover:text-[#FDFBF7]"
            >
              <span>{meta.actionLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      )
    }

    if (item.externalUrl) {
      return (
        <a
          href={item.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="motion-arrow inline-flex items-center gap-2.5 rounded-full bg-[#FDFBF7] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1412] shadow-lg transition-colors hover:bg-[#EADFCF]"
        >
          <span>{meta.actionLabel}</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      )
    }

    return null
  }

  const leadThumbnail =
    leadItem.contentType === CONTENT_TYPES.VIDEO
      ? getYouTubeThumbnail(leadItem)
      : leadItem.thumbnail

  const leadEmbedUrl =
    leadItem.contentType === CONTENT_TYPES.VIDEO
      ? getYouTubeEmbedUrl(leadItem)
      : leadItem.embedUrl || null

  return (
    <section aria-labelledby="featured-insights-heading" className="mb-14 sm:mb-16">
      <div className="mb-5 flex items-center gap-3">
        <span
          id="featured-insights-heading"
          className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C6D58] dark:text-[#B18B70]"
        >
          Featured Insight
        </span>
        <span className="h-px flex-1 bg-[#EADFCF] dark:bg-white/10" />
        <span className="font-serif text-sm italic text-[#8C6D58] dark:text-[#B18B70]">
          Editorial Pick
        </span>
      </div>

      <ScrollReveal
        as="article"
        className={`relative overflow-hidden rounded-3xl border border-[#3A2D27] bg-gradient-to-br from-[#2C221E] via-[#1A1412] to-[#0D0A09] text-[#FDFBF7] shadow-2xl motion-lift dark:border-white/10 dark:from-[#211E1B] dark:via-[#191715] dark:to-[#11100F] ${
          leadThumbnail ? 'grid lg:grid-cols-[1.15fr_0.85fr]' : ''
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8C6D58]/20 blur-3xl"
        />

        {leadThumbnail && (
          <div className="relative min-h-[260px] overflow-hidden bg-[#16110E] sm:min-h-[320px] lg:order-2">
            <img
              src={leadThumbnail}
              alt={leadItem.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/70 via-transparent to-transparent" />
            {leadEmbedUrl && onOpenEmbed && (
              <button
                type="button"
                onClick={() => onOpenEmbed(leadItem, leadEmbedUrl)}
                aria-label={`Play ${leadItem.title}`}
                className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#FDFBF7] text-[#1A1412] shadow-xl transition-transform hover:scale-105"
              >
                {leadItem.contentType === CONTENT_TYPES.PODCAST ? (
                  <Headphones className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 fill-current" />
                )}
              </button>
            )}
          </div>
        )}

        <div className="relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#D9C7B0]">
              <FormatBadge item={leadItem} variant="dark" />
              {leadItem.category && (
                <span className="text-[#C2B2A3]">{leadItem.category}</span>
              )}
              {leadItem.publishedAt && (
                <span className="inline-flex items-center gap-1.5 font-medium normal-case tracking-normal text-[#C2B2A3]">
                  <Calendar className="h-3.5 w-3.5 text-[#D9C7B0]" />
                  {leadItem.publishedAt}
                </span>
              )}
              {leadItem.durationOrReadTime && (
                <span className="inline-flex items-center gap-1.5 font-medium normal-case tracking-normal text-[#C2B2A3]">
                  <Clock className="h-3.5 w-3.5 text-[#D9C7B0]" />
                  {leadItem.durationOrReadTime}
                </span>
              )}
            </div>

            <h2 className="mb-4 max-w-3xl text-2xl font-extrabold leading-tight tracking-tight text-[#FDFBF7] sm:text-4xl">
              {leadItem.contentType === CONTENT_TYPES.ARTICLE && leadItem.slug ? (
                <Link
                  to={`/blog/${leadItem.slug}`}
                  className="transition-colors hover:text-[#D9C7B0]"
                >
                  {leadItem.title}
                </Link>
              ) : (
                leadItem.title
              )}
            </h2>

            <p className="mb-8 max-w-2xl text-sm leading-relaxed text-[#C2B2A3] sm:text-base sm:leading-7">
              {leadItem.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            {renderLeadAction(leadItem)}
            {leadItem.author?.name && (
              <p className="text-xs font-medium text-[#C2B2A3]">
                By <span className="text-[#FDFBF7]">{leadItem.author.name}</span>
              </p>
            )}
          </div>
        </div>
      </ScrollReveal>

      {secondaryItems.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {secondaryItems.slice(0, 2).map((item, idx) => (
            <ScrollReveal
              key={item.id}
              as="article"
              delay={idx * 70}
              className="flex flex-col justify-between rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] p-6 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <FormatBadge item={item} variant="light" />
                  {item.publishedAt && (
                    <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                      {item.publishedAt}
                    </span>
                  )}
                </div>
                <h3 className="mb-2 text-lg font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
                  {item.description}
                </p>
              </div>
              {item.contentType === CONTENT_TYPES.ARTICLE && item.slug ? (
                <Link
                  to={`/blog/${item.slug}`}
                  className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : item.externalUrl ? (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                >
                  <span>{(PLATFORM_META[item.platform] || PLATFORM_META.media).actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </ScrollReveal>
          ))}
        </div>
      )}
    </section>
  )
}

export default FeaturedSpotlight
