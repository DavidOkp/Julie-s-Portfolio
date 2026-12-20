import { BookOpen, Mic, Play, Radio, Share2 } from 'lucide-react'
import { SocialIcon } from '../SocialIcon'
import { CONTENT_TYPES, PLATFORM_META } from '../../data/contentHub.data'

const getFallbackIcon = (contentType) => {
  switch (contentType) {
    case CONTENT_TYPES.VIDEO:
      return <Play className="h-3 w-3" />
    case CONTENT_TYPES.PODCAST:
      return <Mic className="h-3 w-3" />
    case CONTENT_TYPES.SOCIAL:
      return <Share2 className="h-3 w-3" />
    case CONTENT_TYPES.MEDIA:
      return <Radio className="h-3 w-3" />
    default:
      return <BookOpen className="h-3 w-3" />
  }
}

const variantClasses = {
  light:
    'border-[#D9C7B0] bg-[#FDFBF7] text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#D9C7B0]',
  dark:
    'border-[#4A3B34] bg-[#382C27] text-[#D9C7B0] dark:border-white/10 dark:bg-[#2A2420] dark:text-[#D9C7B0]',
  overlay:
    'border-white/30 bg-white/95 text-[#241B15] shadow-sm backdrop-blur-md',
}

const FormatBadge = ({ item, variant = 'light', className = '' }) => {
  const meta = PLATFORM_META[item?.platform] || PLATFORM_META[item?.contentType] || PLATFORM_META.article
  const label = item?.mediaType || meta.formatLabel

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${variantClasses[variant] || variantClasses.light} ${className}`}
    >
      {meta.iconKey ? (
        <SocialIcon name={meta.iconKey} className="h-3 w-3 shrink-0" />
      ) : (
        getFallbackIcon(item?.contentType)
      )}
      <span>{label}</span>
    </span>
  )
}

export default FormatBadge
