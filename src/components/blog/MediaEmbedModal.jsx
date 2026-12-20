import { useEffect } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import FormatBadge from './FormatBadge'

const MediaEmbedModal = ({ item, embedUrl, onClose }) => {
  useEffect(() => {
    if (!item || !embedUrl) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, embedUrl, onClose])

  if (!item || !embedUrl) return null

  const isAudioEmbed = item.contentType === 'podcast'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-embed-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1412]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl overflow-hidden rounded-3xl border border-[#3A2D27] bg-[#1A1412] text-[#FDFBF7] shadow-2xl dark:border-white/10 dark:bg-[#191715]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#2E231F] px-5 py-4 sm:px-6 dark:border-white/10">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <FormatBadge item={item} variant="dark" />
              {item.publishedAt && (
                <span className="text-xs text-[#C2B2A3]">{item.publishedAt}</span>
              )}
            </div>
            <h3
              id="media-embed-modal-title"
              className="truncate text-base font-bold text-[#FDFBF7] sm:text-lg"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close media player"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4A3B34] bg-[#2C221E] text-[#D9C7B0] transition-colors hover:bg-[#382C27] hover:text-white dark:border-white/10 dark:bg-[#211E1B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className={isAudioEmbed ? 'p-5 sm:p-6' : 'aspect-video w-full bg-black'}>
          <iframe
            src={embedUrl}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={isAudioEmbed ? 'h-[232px] w-full rounded-2xl border-0' : 'h-full w-full border-0'}
          />
        </div>

        {item.externalUrl && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2E231F] px-5 py-3.5 text-xs text-[#C2B2A3] sm:px-6 dark:border-white/10">
            <span>Prefer to view directly on the original platform?</span>
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#D9C7B0] transition-colors hover:text-[#FDFBF7]"
            >
              <span>Open Original</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default MediaEmbedModal
