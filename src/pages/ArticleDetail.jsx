import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Copy,
  FileText,
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { SocialIcon } from '../components/SocialIcon'
import FormatBadge from '../components/blog/FormatBadge'
import ContentCard from '../components/blog/ContentCard'
import MediaEmbedModal from '../components/blog/MediaEmbedModal'
import authorPortrait from '../assets/red-head-shot.webp'
import { getArticleBySlug, getRelatedContent } from '../data/contentHub.data'

const ArticleDetail = () => {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)
  const [activeEmbed, setActiveEmbed] = useState(null)

  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <div className="min-h-[calc(100vh-80px)] bg-[#FDFBF7] px-6 py-20 dark:bg-[#11100F]">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-10 text-center dark:border-white/10 dark:bg-[#191715]">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D58] dark:text-[#B18B70]">
            Publication Not Found
          </p>
          <h1 className="mb-4 text-3xl font-extrabold text-[#1A1412] dark:text-[#F5F0E9]">
            We couldn&apos;t locate that article.
          </h1>
          <p className="mb-8 text-sm leading-relaxed text-[#5C4A3E] dark:text-[#B8ADA1]">
            The article link may have moved or is not yet published. Return to the Insights &amp;
            Media Hub to browse all available publications.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#1A1412] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] transition-colors hover:bg-[#382C27] dark:bg-[#B18B70] dark:text-[#11100F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Insights &amp; Media Hub</span>
          </Link>
        </div>
      </div>
    )
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const encodedUrl = encodeURIComponent(shareUrl)
  const encodedTitle = encodeURIComponent(article.title)
  const relatedItems = getRelatedContent(article, 2)
  const hasFullSections = Array.isArray(article.sections) && article.sections.length > 0

  const handleCopyLink = async () => {
    if (!shareUrl) return
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#FDFBF7] px-5 py-12 pb-24 sm:px-6 lg:px-8 dark:bg-[#11100F]">
      <article className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8C6D58] transition-colors hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Insights &amp; Media Hub</span>
          </Link>
        </div>

        {/* Article Header */}
        <ScrollReveal className="mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-medium text-[#8C6D58] dark:text-[#B18B70]">
            <FormatBadge item={article} variant="light" />
            <span className="font-bold uppercase tracking-widest">{article.category}</span>
            {article.publishedAt && (
              <span className="inline-flex items-center gap-1.5 text-[#5C4A3E] dark:text-[#B8ADA1]">
                <Calendar className="h-3.5 w-3.5 text-[#8C6D58] dark:text-[#B18B70]" />
                {article.publishedAt}
              </span>
            )}
            {article.durationOrReadTime && (
              <span className="inline-flex items-center gap-1.5 text-[#5C4A3E] dark:text-[#B8ADA1]">
                <Clock className="h-3.5 w-3.5 text-[#8C6D58] dark:text-[#B18B70]" />
                {article.durationOrReadTime}
              </span>
            )}
          </div>

          <h1 className="mb-6 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1412] sm:text-5xl dark:text-[#F5F0E9]">
            {article.title}
          </h1>

          <p className="mb-8 text-lg leading-relaxed text-[#5C4A3E] sm:text-xl dark:text-[#B8ADA1]">
            {article.description}
          </p>

          {/* Author & Social Share Row */}
          <div className="flex flex-col justify-between gap-5 border-y border-[#EADFCF] py-5 sm:flex-row sm:items-center dark:border-white/10">
            <div className="flex items-center gap-3.5">
              <img
                src={authorPortrait}
                alt={article.author?.name || 'Juliana Onuh, FCCA'}
                className="h-12 w-12 rounded-2xl border border-[#EADFCF] object-cover object-[center_28%] dark:border-white/10"
              />
              <div>
                <p className="text-sm font-bold text-[#1A1412] dark:text-[#F5F0E9]">
                  {article.author?.name || 'Juliana Onuh, FCCA'}
                </p>
                <p className="text-xs text-[#8C6D58] dark:text-[#B18B70]">
                  {article.author?.role || 'Co-Founder & CFO, Deda Hospital Ltd'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C6D58] dark:text-[#B18B70]">
                Share:
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EADFCF] bg-[#F4EFE6] text-[#5C4A3E] transition-colors hover:border-[#8C6D58] hover:bg-[#1A1412] hover:text-[#FDFBF7] dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] dark:hover:bg-[#B18B70] dark:hover:text-[#11100F]"
              >
                <SocialIcon name="linkedin" className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on X"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EADFCF] bg-[#F4EFE6] text-[#5C4A3E] transition-colors hover:border-[#8C6D58] hover:bg-[#1A1412] hover:text-[#FDFBF7] dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] dark:hover:bg-[#B18B70] dark:hover:text-[#11100F]"
              >
                <SocialIcon name="x" className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EADFCF] bg-[#F4EFE6] px-3.5 py-2 text-xs font-semibold text-[#5C4A3E] transition-colors hover:border-[#8C6D58] hover:text-[#1A1412] cursor-pointer dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] dark:hover:text-[#F5F0E9]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Optional Featured Image */}
        {article.thumbnail && (
          <div className="mb-10 overflow-hidden rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] dark:border-white/10 dark:bg-[#191715]">
            <img
              src={article.thumbnail}
              alt={article.title}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
        )}

        {/* Article Body Content */}
        {hasFullSections ? (
          <div className="space-y-8 text-base leading-8 text-[#2C221E] dark:text-[#D8CFC5]">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="text-2xl font-bold tracking-tight text-[#1A1412] dark:text-[#F5F0E9]">
                    {section.heading}
                  </h2>
                )}
                {(section.paragraphs || []).map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-7 sm:p-10 dark:border-white/10 dark:bg-[#191715]">
            <div className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C6D58] dark:text-[#B18B70]">
              <FileText className="h-4 w-4" />
              <span>Executive Summary</span>
            </div>

            <p className="mb-6 text-base leading-8 text-[#2C221E] dark:text-[#D8CFC5]">
              {article.description}
            </p>

            <div className="rounded-2xl border border-[#D9C7B0]/70 bg-[#FDFBF7] p-5 text-sm leading-relaxed text-[#5C4A3E] dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
              <p className="mb-3">
                The complete long-form manuscript for this publication is currently being finalized
                for online release. If you would like to discuss this topic directly or request an
                executive briefing, please get in touch.
              </p>
              <Link
                to="/contact"
                className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A1412] hover:text-[#8C6D58] dark:text-[#F5F0E9] dark:hover:text-[#B18B70]"
              >
                <span>Contact the Executive Office</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#EADFCF] pt-6 dark:border-white/10">
            <span className="mr-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C6D58] dark:text-[#B18B70]">
              Topics:
            </span>
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#EADFCF] bg-[#F4EFE6] px-3 py-1 text-xs font-medium text-[#5C4A3E] dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* Related Publications */}
      {relatedItems.length > 0 && (
        <section
          aria-labelledby="related-publications-heading"
          className="mx-auto mt-16 max-w-7xl border-t border-[#EADFCF] pt-14 dark:border-white/10"
        >
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2
              id="related-publications-heading"
              className="text-2xl font-bold tracking-tight text-[#1A1412] dark:text-[#F5F0E9]"
            >
              More Insights &amp; Publications
            </h2>
            <Link
              to="/blog"
              className="motion-arrow inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8C6D58] hover:text-[#1A1412] dark:text-[#B18B70] dark:hover:text-[#F5F0E9]"
            >
              <span>All Content</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {relatedItems.map((item, idx) => (
              <ContentCard
                key={item.id}
                item={item}
                index={idx}
                onOpenEmbed={(embedItem, embedUrl) => setActiveEmbed({ item: embedItem, embedUrl })}
              />
            ))}
          </div>
        </section>
      )}

      <MediaEmbedModal
        item={activeEmbed?.item}
        embedUrl={activeEmbed?.embedUrl}
        onClose={() => setActiveEmbed(null)}
      />
    </div>
  )
}

export default ArticleDetail
