import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Headphones,
  Play,
  Radio,
} from 'lucide-react'
import ScrollReveal from '../ScrollReveal'
import FormatBadge from './FormatBadge'
import { SocialIcon } from '../SocialIcon'
import {
  CONTENT_TYPES,
  PLATFORM_META,
  getYouTubeEmbedUrl,
  getYouTubeThumbnail,
} from '../../data/contentHub.data'

const ContentCard = ({ item, index = 0, onOpenEmbed }) => {
  const meta = PLATFORM_META[item.platform] || PLATFORM_META[item.contentType] || PLATFORM_META.article

  // 1. Video & YouTube Card (16:9 media-first with lazy click-to-play embed)
  if (item.contentType === CONTENT_TYPES.VIDEO) {
    const thumbnail = getYouTubeThumbnail(item)
    const embedUrl = getYouTubeEmbedUrl(item)

    return (
      <ScrollReveal
        as="article"
        delay={index * 65}
        className="group flex flex-col overflow-hidden rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
      >
        <div className="relative aspect-video w-full overflow-hidden bg-[#241B15]">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2C221E] to-[#1A1412] text-[#D9C7B0]">
              <SocialIcon name="youtube" className="h-10 w-10 opacity-70" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1412]/70 via-transparent to-transparent" />
          <div className="absolute left-4 top-4">
            <FormatBadge item={item} variant="overlay" />
          </div>
          {item.durationOrReadTime && (
            <span className="absolute bottom-3 left-4 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
              {item.durationOrReadTime}
            </span>
          )}
          {embedUrl && onOpenEmbed && (
            <button
              type="button"
              onClick={() => onOpenEmbed(item, embedUrl)}
              aria-label={`Watch ${item.title}`}
              className="absolute bottom-3 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#FDFBF7] text-[#1A1412] shadow-lg transition-all group-hover:bg-[#8C6D58] group-hover:text-[#FDFBF7]"
            >
              <Play className="h-4 w-4 fill-current" />
            </button>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {item.category && (
              <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#8C6D58] dark:text-[#B18B70]">
                {item.category}
              </p>
            )}
            <h3 className="mb-2.5 text-lg font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
              {item.title}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
            <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
              {item.publishedAt || 'Video Publication'}
            </span>
            <div className="flex items-center gap-3">
              {embedUrl && onOpenEmbed && (
                <button
                  type="button"
                  onClick={() => onOpenEmbed(item, embedUrl)}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>Watch</span>
                </button>
              )}
              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#8C6D58] transition-colors hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
                >
                  <span>YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </ScrollReveal>
    )
  }

  // 2. Podcast & Audio Card
  if (item.contentType === CONTENT_TYPES.PODCAST) {
    return (
      <ScrollReveal
        as="article"
        delay={index * 65}
        className="flex flex-col justify-between rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] p-6 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
      >
        <div>
          <div className="mb-4 flex items-start gap-4">
            {item.thumbnail ? (
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="h-20 w-20 shrink-0 rounded-2xl border border-[#EADFCF] object-cover dark:border-white/10"
              />
            ) : (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#1A1412] text-[#D9C7B0] dark:bg-[#211E1B] dark:text-[#B18B70]">
                <Headphones className="h-7 w-7" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <FormatBadge item={item} variant="light" />
                {item.durationOrReadTime && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                    <Clock className="h-3 w-3" />
                    {item.durationOrReadTime}
                  </span>
                )}
              </div>
              {item.showName && (
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8C6D58] dark:text-[#B18B70]">
                  {item.showName}
                </p>
              )}
            </div>
          </div>

          <h3 className="mb-2.5 text-xl font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
            {item.title}
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
            {item.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
          <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
            {item.publishedAt || 'Audio Episode'}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {item.embedUrl && onOpenEmbed && (
              <button
                type="button"
                onClick={() => onOpenEmbed(item, item.embedUrl)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1A1412] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] dark:bg-[#B18B70] dark:text-[#11100F]"
              >
                <Headphones className="h-3 w-3" />
                <span>Play Episode</span>
              </button>
            )}
            {(item.spotifyUrl || item.externalUrl) && (
              <a
                href={item.spotifyUrl || item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
              >
                <span>{item.spotifyUrl ? 'Spotify' : meta.actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {item.applePodcastsUrl && (
              <a
                href={item.applePodcastsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#8C6D58] transition-colors hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
              >
                <span>Apple Podcasts</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </ScrollReveal>
    )
  }

  // 3. Social Media Publication Card
  if (item.contentType === CONTENT_TYPES.SOCIAL) {
    return (
      <ScrollReveal
        as="article"
        delay={index * 65}
        className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EADFCF] bg-[#FDFBF7] transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
      >
        {item.thumbnail && (
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EADFCF]/40 dark:bg-[#211E1B]">
            <img
              src={item.thumbnail}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <FormatBadge item={item} variant="light" />
              {item.publishedAt && (
                <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                  {item.publishedAt}
                </span>
              )}
            </div>

            {item.category && (
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-[#8C6D58] dark:text-[#B18B70]">
                {item.category}
              </p>
            )}

            <h3 className="mb-2.5 text-lg font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
              {item.title}
            </h3>

            <p className="mb-5 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EADFCF] pt-4 dark:border-white/10">
            {item.embedUrl && onOpenEmbed ? (
              <button
                type="button"
                onClick={() => onOpenEmbed(item, item.embedUrl)}
                className="text-xs font-bold uppercase tracking-wider text-[#8C6D58] transition-colors hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
              >
                Preview Post
              </button>
            ) : (
              <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                {meta.label}
              </span>
            )}
            {item.externalUrl && (
              <a
                href={item.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
              >
                <span>{meta.actionLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </ScrollReveal>
    )
  }

  // 4. Media Appearance & Interview Card
  if (item.contentType === CONTENT_TYPES.MEDIA) {
    return (
      <ScrollReveal
        as="article"
        delay={index * 65}
        className="flex flex-col justify-between rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] p-6 sm:p-7 transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
      >
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <FormatBadge item={item} variant="light" />
            {item.publishedAt && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                <Calendar className="h-3 w-3" />
                {item.publishedAt}
              </span>
            )}
          </div>

          {item.organization && (
            <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#8C6D58] dark:text-[#B18B70]">
              <Radio className="h-3.5 w-3.5" />
              <span>{item.organization}</span>
            </p>
          )}

          <h3 className="mb-2.5 text-xl font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
            {item.title}
          </h3>
          <p className="mb-6 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#EADFCF] pt-4 dark:border-white/10">
          <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
            {item.category || 'External Media'}
          </span>
          {item.externalUrl && (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
            >
              <span>View Source</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </ScrollReveal>
    )
  }

  // 5. Default: Written Article Card (matches existing Blog.jsx editorial card)
  return (
    <ScrollReveal
      as="article"
      delay={index * 65}
      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] transition-all hover:border-[#8C6D58] motion-lift dark:border-white/10 dark:bg-[#191715] dark:hover:border-[#B18B70]"
    >
      {item.thumbnail && (
        <Link to={`/blog/${item.slug}`} className="block aspect-[16/9] w-full overflow-hidden bg-[#EADFCF]/40 dark:bg-[#211E1B]">
          <img
            src={item.thumbnail}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <FormatBadge item={item} variant="light" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C6D58] dark:text-[#B18B70]">
                {item.category}
              </span>
            </div>
            {item.durationOrReadTime && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
                <Clock className="h-3 w-3" />
                {item.durationOrReadTime}
              </span>
            )}
          </div>

          <h3 className="mb-3 text-xl font-bold leading-snug text-[#1A1412] dark:text-[#F5F0E9]">
            <Link
              to={`/blog/${item.slug}`}
              className="transition-colors hover:text-[#8C6D58] dark:hover:text-[#B18B70]"
            >
              {item.title}
            </Link>
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#EADFCF] pt-4 dark:border-white/10">
          <span className="text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
            {item.publishedAt}
          </span>
          <Link
            to={`/blog/${item.slug}`}
            className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
          >
            <span>Read Article</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </ScrollReveal>
  )
}

export default ContentCard
