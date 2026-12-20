import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Headphones, Mic, Radio, Share2, Video } from 'lucide-react'
import { SocialIcon } from '../SocialIcon'
import { CONTENT_TYPES, officialChannels } from '../../data/contentHub.data'

const emptyConfig = {
  [CONTENT_TYPES.VIDEO]: {
    icon: Video,
    eyebrow: 'Video & YouTube Library',
    title: 'Curated video briefings & keynotes are being indexed here.',
    description:
      'Individual YouTube talks, executive strategy discussions, and recorded presentations will appear in this library with on-demand playback as episodes are linked.',
    channelGroup: 'video',
  },
  [CONTENT_TYPES.PODCAST]: {
    icon: Headphones,
    eyebrow: 'Podcasts & Audio Conversations',
    title: 'Podcast episodes & guest audio appearances coming to this archive.',
    description:
      'Verified Spotify and Apple Podcasts episodes, interviews, and leadership conversations will be listed here with episode metadata and direct listening links.',
    channelGroup: 'podcast',
  },
  [CONTENT_TYPES.SOCIAL]: {
    icon: Share2,
    eyebrow: 'Social Media Publications',
    title: 'Selected social publications across platforms will appear here.',
    description:
      'Highlighted posts and commentary from LinkedIn, X, Instagram, Facebook, and TikTok will be curated in this feed. In the meantime, explore active official profiles directly.',
    channelGroup: 'social',
  },
  [CONTENT_TYPES.MEDIA]: {
    icon: Radio,
    eyebrow: 'Media Appearances & Interviews',
    title: 'Press features, interviews & speaking engagements archive.',
    description:
      'Television and radio interviews, conference panels, and featured publications will be archived here with media organization credits and source links.',
    channelGroup: null,
  },
  [CONTENT_TYPES.ARTICLE]: {
    icon: Mic,
    eyebrow: 'Articles & Publications',
    title: 'No written articles match the current selection.',
    description: 'Try clearing your search term or explore another content format.',
    channelGroup: null,
  },
}

const CategoryEmptyState = ({ contentType, platformFilter = 'all', onReset }) => {
  const config = emptyConfig[contentType] || emptyConfig[CONTENT_TYPES.ARTICLE]
  const Icon = config.icon

  const matchingChannels = officialChannels.filter((channel) => {
    if (!channel.url) return false
    if (contentType === CONTENT_TYPES.SOCIAL && platformFilter !== 'all') {
      return channel.id === platformFilter
    }
    return config.channelGroup ? channel.group === config.channelGroup : false
  })

  return (
    <div className="rounded-3xl border border-[#EADFCF] bg-[#F4EFE6]/80 p-8 sm:p-10 dark:border-white/10 dark:bg-[#191715]">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6D58] dark:text-[#B18B70]">
            <Icon className="h-3.5 w-3.5" />
            <span>{config.eyebrow}</span>
          </div>
          <h3 className="mb-2.5 text-xl font-bold text-[#1A1412] sm:text-2xl dark:text-[#F5F0E9]">
            {config.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
            {config.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {matchingChannels.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] dark:bg-[#F5F0E9] dark:text-[#11100F] dark:hover:bg-[#EADFCF]"
            >
              <SocialIcon name={channel.icon} className="h-3.5 w-3.5" />
              <span>Visit {channel.name}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ))}

          {contentType === CONTENT_TYPES.MEDIA && (
            <Link
              to="/contact"
              className="motion-arrow inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] dark:bg-[#F5F0E9] dark:text-[#11100F] dark:hover:bg-[#EADFCF]"
            >
              <span>Media & Speaking Inquiries</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}

          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9C7B0] bg-[#FDFBF7] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] transition-colors hover:border-[#8C6D58] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#F5F0E9]"
            >
              <span>View All Content</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default CategoryEmptyState
