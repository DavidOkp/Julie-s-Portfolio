import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Award,
  Lightbulb,
  Target,
  ShieldCheck,
  Briefcase,
  Quote,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowRight
} from 'lucide-react'
import profileImage from '../assets/juliee-onuh.webp'
import image2 from '../assets/black-pose.webp'
import image3 from '../assets/image-seating.webp'
import Insights from '../components/Insights'
import TypewriterHeadline from '../components/TypewriterHeadline'
import ScrollReveal from '../components/ScrollReveal'
import { heroSlides } from '../data/hero.data'
import { competencies } from '../data/expertise.data'


const TYPEWRITER_TYPING_SPEED_MS = 40
const TYPEWRITER_PAUSE_DURATION_MS = 1300
const TYPEWRITER_ERASING_SPEED_MS = 22
const TYPEWRITER_SETTLE_DELAY_MS = 120
const REDUCED_MOTION_SLIDE_DURATION_MS = 5000
const MAX_PROGRESS_FRAME_DELTA_MS = 100

const About = () => {
  const [heroSlide, setHeroSlide] = useState(0)
  const [slideResetKey, setSlideResetKey] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (e) => setPrefersReducedMotion(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const [isSplashActive, setIsSplashActive] = useState(true)

  useEffect(() => {
    if (typeof document === 'undefined') return

    let observer = null
    const rafId = requestAnimationFrame(() => {
      const splashEl = document.querySelector('div[role="status"].fixed.inset-0')
      if (!splashEl) {
        setIsSplashActive(false)
        return
      }
      const observeTarget = splashEl.parentNode || document.body
      observer = new MutationObserver(() => {
        if (!splashEl.isConnected) {
          setIsSplashActive(false)
          observer?.disconnect()
        }
      })
      observer.observe(observeTarget, { childList: true })
    })

    return () => {
      cancelAnimationFrame(rafId)
      observer?.disconnect()
    }
  }, [])

  const slideResetKeyRef = useRef(slideResetKey)
  const isPausedRef = useRef(isPaused)
  const lastCompletedResetKeyRef = useRef(-1)
  const progressBarRefs = useRef([])
  const progressCycleRef = useRef('')
  const progressElapsedRef = useRef(0)

  useEffect(() => {
    slideResetKeyRef.current = slideResetKey
  }, [slideResetKey])

  useEffect(() => {
    isPausedRef.current = isPaused
  }, [isPaused])

  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)

  const carouselImages = [
    { src: profileImage, alt: "Juliana Onuh - Executive Portrait" },
    { src: image2, alt: "Juliana Onuh - Strategic Consultation" },
    { src: image3, alt: "Juliana Onuh - Advisory & Leadership" },
  ]

  // GPU-composited progress bar animation without triggering React re-renders on About
  useEffect(() => {
    const cycleKey = `${heroSlide}-${slideResetKey}`
    if (progressCycleRef.current !== cycleKey) {
      progressCycleRef.current = cycleKey
      progressElapsedRef.current = 0
      progressBarRefs.current.forEach((el) => {
        if (el) el.style.transform = 'scaleX(0)'
      })
    }

    if (isPaused || isSplashActive) return

    const activeSlide = heroSlides[heroSlide]
    const activeHeadlineLength =
      (activeSlide.titleStart?.length || 0) +
      (activeSlide.titleHighlight?.length || 0) +
      (activeSlide.titleEnd?.length || 0)

    const totalDuration = prefersReducedMotion
      ? REDUCED_MOTION_SLIDE_DURATION_MS
      : activeHeadlineLength * (TYPEWRITER_TYPING_SPEED_MS + TYPEWRITER_ERASING_SPEED_MS) +
        TYPEWRITER_PAUSE_DURATION_MS +
        TYPEWRITER_SETTLE_DELAY_MS

    let rafId = null
    let lastTime = null

    const stepProgress = (now) => {
      if (lastTime === null) {
        lastTime = now
      }
      const dt = Math.min(Math.max(now - lastTime, 0), MAX_PROGRESS_FRAME_DELTA_MS)
      lastTime = now

      progressElapsedRef.current += dt
      const ratio = Math.min(progressElapsedRef.current / totalDuration, 1)

      const activeBar = progressBarRefs.current[heroSlide]
      if (activeBar) {
        activeBar.style.transform = `scaleX(${ratio})`
      }

      if (ratio >= 1) {
        if (prefersReducedMotion) {
          setHeroSlide((current) => (current + 1) % heroSlides.length)
          setSlideResetKey((k) => k + 1)
        }
        // In normal motion mode, wait cleanly at scaleX(1) for TypewriterHeadline onComplete
        return
      }

      rafId = requestAnimationFrame(stepProgress)
    }

    rafId = requestAnimationFrame(stepProgress)

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
      }
    }
  }, [isPaused, isSplashActive, prefersReducedMotion, heroSlide, slideResetKey])

  const handleHeadlineComplete = useCallback((completedResetKey) => {
    if (
      isPausedRef.current ||
      completedResetKey !== slideResetKeyRef.current ||
      lastCompletedResetKeyRef.current === completedResetKey
    ) {
      return
    }
    lastCompletedResetKeyRef.current = completedResetKey
    setHeroSlide((current) => (current + 1) % heroSlides.length)
    setSlideResetKey((k) => k + 1)
  }, [])

  const nextHeroSlide = () => {
    setHeroSlide((prev) => (prev + 1) % heroSlides.length)
    setSlideResetKey((k) => k + 1)
  }

  const prevHeroSlide = () => {
    setHeroSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
    setSlideResetKey((k) => k + 1)
  }

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > 50) {
      nextHeroSlide()
    } else if (distance < -50) {
      prevHeroSlide()
    }
    setTouchStart(null)
    setTouchEnd(null)
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [carouselImages.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)

  return (
    <div className="bg-[#FDFBF7] text-[#1A1412] dark:bg-[#11100F] dark:text-[#F5F0E9]">
      <section
        aria-labelledby="about-hero-title"
        className="relative isolate flex min-h-[100dvh] lg:min-h-[820px] items-center overflow-hidden bg-[#FDFBF7] dark:bg-[#11100F]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_18%_45%,#fffefa_0%,#FDFBF7_58%,#F4EFE6_100%)] dark:bg-[radial-gradient(ellipse_at_18%_45%,#1c1917_0%,#11100F_58%,#161412_100%)]" />

        {/* Micro-grid overlay */}
        <div
          className="absolute inset-0 z-0 opacity-[0.035] pointer-events-none mix-blend-multiply dark:opacity-[0.03] dark:mix-blend-screen"
          style={{
            backgroundImage: `linear-gradient(#1A1412 1px, transparent 1px), linear-gradient(to right, #1A1412 1px, transparent 1px)`,
            backgroundSize: '48px 48px'
          }}
        />

        {/* Ethereal ambient light spheres */}
        <div className="absolute -top-24 -left-24 z-0 h-[360px] sm:h-[520px] w-[360px] sm:w-[520px] rounded-full bg-[#D9C7B0]/25 dark:bg-[#B18B70]/10 blur-[100px] sm:blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-32 right-1/3 z-0 h-[360px] sm:h-[480px] w-[360px] sm:w-[480px] rounded-full bg-[#8C6D58]/12 dark:bg-[#8C6D58]/10 blur-[100px] sm:blur-[140px] pointer-events-none" />
        <div className="hidden sm:block absolute -top-32 right-[-5%] z-0 h-[680px] w-[680px] rounded-full border border-[#8C6D58]/10 dark:border-[#B18B70]/10 pointer-events-none shadow-[0_0_80px_rgba(140,109,88,0.03)]" />

        {/* Dynamic Watermark that changes per slide (Hidden on mobile to preserve visual cleanliness) */}
        <div className="hidden md:block absolute left-6 top-1/2 z-0 -translate-y-1/2 select-none pointer-events-none font-serif text-[12vw] font-bold tracking-tighter text-[#1A1412] dark:text-[#F5F0E9] whitespace-nowrap overflow-hidden">
          {heroSlides.map((slide, index) => (
            <span
              key={slide.id}
              className={`block transition-all duration-1000 ease-in-out ${index === heroSlide ? 'opacity-[0.03] dark:opacity-[0.04] scale-100' : 'opacity-0 scale-95 pointer-events-none hidden'
                }`}
            >
              {slide.watermark}
            </span>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-28">
          <div className="max-w-4xl lg:max-w-[58%]">

            {/* Carousel Text & Mobile Image Container */}
            <div className="relative min-h-[740px] sm:min-h-[680px] lg:min-h-[440px] flex flex-col justify-center">
              {heroSlides.map((slide, index) => {
                const isActive = index === heroSlide
                return (
                  <div
                    key={slide.id}
                    className={`transition-[opacity,transform] duration-700 ease-out ${isActive
                      ? 'opacity-100 translate-y-0 relative z-10'
                      : 'opacity-0 translate-y-6 pointer-events-none absolute inset-0 z-0'
                      }`}
                  >
                    {/* Eyebrow / Tag */}
                    {/* <div className="mb-3.5 sm:mb-6 inline-flex flex-wrap items-center gap-1.5 sm:gap-2 rounded-full border border-[#D9C7B0]/80 bg-[#FDFBF7]/90 px-2.5 sm:px-4 py-1 sm:py-2 text-[8.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#5C4A3E] shadow-[0_8px_24px_rgba(26,20,18,0.04)] backdrop-blur-sm dark:border-white/10 dark:bg-[#191715]/90 dark:text-[#B8ADA1] dark:shadow-none">
                      <Lightbulb className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-[#8C6D58] dark:text-[#B18B70]" />
                      <span>{slide.tag}</span>
                      <span className="hidden sm:inline text-[#8C6D58]/60 dark:text-[#B18B70]/60">•</span>
                      <span className="hidden sm:inline text-[#8C6D58] dark:text-[#B18B70] font-semibold">{slide.badge}</span>
                    </div> */}

                    {/* Headline */}
                    <h1 id={isActive ? "about-hero-title" : undefined} className="mb-4 sm:mb-6 max-w-[20ch] text-3xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.2rem] font-extrabold leading-[1.12] sm:leading-[1.04] text-[#1A1412] dark:text-[#F5F0E9]">
                      <TypewriterHeadline
                        titleStart={slide.titleStart}
                        titleHighlight={slide.titleHighlight}
                        titleEnd={slide.titleEnd}
                        isActive={isActive}
                        isPaused={isPaused}
                        resetKey={slideResetKey}
                        typingSpeed={TYPEWRITER_TYPING_SPEED_MS}
                        pauseDuration={TYPEWRITER_PAUSE_DURATION_MS}
                        erasingSpeed={TYPEWRITER_ERASING_SPEED_MS}
                        settleDelay={TYPEWRITER_SETTLE_DELAY_MS}
                        prefersReducedMotion={prefersReducedMotion}
                        isSplashActive={isSplashActive}
                        onComplete={handleHeadlineComplete}
                      />
                    </h1>

                    <div
                      className="lg:hidden relative w-full my-6 overflow-hidden rounded-3xl border border-[#EADFCF] bg-gradient-to-b from-[#F4EFE6] to-[#EADFCF]/40 p-2 shadow-xl dark:border-white/10 dark:from-[#191715] dark:to-[#161412] dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
                      onTouchStart={handleTouchStart}
                      onTouchMove={handleTouchMove}
                      onTouchEnd={handleTouchEnd}
                    >
                      <div className={`relative h-[340px] sm:h-[420px] w-full overflow-hidden rounded-2xl ${slide.mobileBgClassName || 'bg-[#EADFCF]/30 dark:bg-[#211E1B]/50'}`}>
                        <img
                          src={slide.image}
                          alt={slide.tag}
                          decoding="async"
                          className={`h-full w-full object-cover object-top filter transition-transform duration-700 ease-out ${slide.imageClassName || 'contrast-[1.03]'}`}
                        />

                        {/* Subtle bottom vignette for badge legibility */}
                        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-10 pointer-events-none" />

                        {/* Top-Right Micro Indicators on Mobile Image */}
                        <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 backdrop-blur-md">
                          {heroSlides.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              onClick={(e) => {
                                e.stopPropagation()
                                setHeroSlide(dotIdx)
                                setSlideResetKey((k) => k + 1)
                              }}
                              aria-label={`Jump to slide ${dotIdx + 1}`}
                              className={`h-1.5 rounded-full transition-all duration-300 ${dotIdx === heroSlide ? 'w-5 bg-[#D9C7B0]' : 'w-1.5 bg-white/40'
                                }`}
                            />
                          ))}
                        </div>

                        {/* Swipe Hint Indicator */}
                        <div className="absolute top-3 left-3 z-20 text-[9px] font-semibold uppercase tracking-wider text-white/70 bg-black/30 border border-white/10 px-2 py-0.5 rounded-full backdrop-blur-sm">
                          Swipe ↔
                        </div>

                        {/* Floating Executive Pill on Mobile Photo */}
                        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between rounded-xl border border-[#382C27]/50 bg-[#1A1412]/90 p-3 text-[#FDFBF7] shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-[#211E1B]/95">
                          <div className="flex items-center gap-2.5">
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#524138] bg-[#2A1E17] text-[#D9C7B0]">
                              <Award className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-[9px] font-extrabold uppercase tracking-widest text-[#D9C7B0]">
                                {slide.badgePill}
                              </p>
                              <p className="text-xs font-semibold text-[#FDFBF7]">Juliana Onuh • FCCA</p>
                            </div>
                          </div>
                          <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-medium">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                            Advisory
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Narrative Description */}
                    <p className="max-w-2xl text-sm sm:text-base font-normal leading-relaxed sm:leading-8 text-[#5C4A3E] mb-3 sm:mb-4 dark:text-[#B8ADA1]">
                      {slide.description}
                    </p>

                    {/* Italic Accent Quote */}
                    <p className="text-xs sm:text-sm font-serif italic text-[#8C6D58] mb-6 sm:mb-8 font-normal dark:text-[#B18B70]">
                      &ldquo;{slide.accentQuote}&rdquo;
                    </p>

                    {/* Action Link & Credential Metric */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6">
                      <Link
                        to={slide.ctaLink}
                        className="motion-arrow group inline-flex items-center justify-between sm:justify-center gap-3 rounded-2xl border border-[#382C27] bg-[#1A1412] px-6 py-3.5 sm:py-4 text-xs font-bold uppercase tracking-wider text-[#FDFBF7] shadow-xl transition-all duration-300 hover:bg-[#2C221E] hover:border-[#8C6D58]/60 hover:shadow-2xl active:scale-[0.98] dark:border-white/15 dark:bg-[#F5F0E9] dark:text-[#11100F] dark:hover:bg-[#EADFCF] dark:shadow-[0_8px_25px_rgba(0,0,0,0.4)]"
                      >
                        <span>{slide.ctaText}</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#382C27] text-[#D9C7B0] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-[#8C6D58] group-hover:text-white dark:bg-[#EADFCF] dark:text-[#11100F] group-hover:dark:bg-[#8C6D58] group-hover:dark:text-white">
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>

                      <div className="flex items-center gap-3 px-3 py-2.5 sm:py-0 sm:px-0 sm:pl-5 sm:border-l border-[#D9C7B0]/80 bg-[#F4EFE6]/60 sm:bg-transparent rounded-xl sm:rounded-none dark:border-white/10 dark:bg-[#191715]/60 sm:dark:bg-transparent">
                        <div>
                          <p className="text-lg sm:xl font-extrabold text-[#1A1412] leading-none dark:text-[#F5F0E9]">{slide.metric}</p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#8C6D58] mt-1 dark:text-[#B18B70]">{slide.metricLabel}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Editorial Timeline & Progress Controls (Fully Responsive for Mobile) */}
            <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-[#EADFCF]/80 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">

              {/* Slide Tabs with Animated Progress Line */}
              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-6 w-full sm:w-auto">
                {heroSlides.map((slide, index) => {
                  const isActive = index === heroSlide
                  return (
                    <button
                      key={slide.id}
                      onClick={() => {
                        setHeroSlide(index)
                        setSlideResetKey((k) => k + 1)
                      }}
                      className="group flex flex-col text-left cursor-pointer transition-all focus:outline-none"
                      aria-label={`Jump to slide ${index + 1}`}
                    >
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                        <span className={`text-[10px] font-mono font-bold tracking-widest transition-colors ${isActive ? 'text-[#1A1412] dark:text-[#F5F0E9]' : 'text-[#8C6D58]/60 dark:text-[#B8ADA1]/60 group-hover:text-[#8C6D58] group-hover:dark:text-[#B18B70]'
                          }`}>
                          0{index + 1}
                        </span>
                        <span className={`text-[11px] sm:text-xs font-semibold tracking-wide transition-colors truncate ${isActive ? 'text-[#1A1412] dark:text-[#F5F0E9]' : 'text-[#8C6D58]/60 dark:text-[#B8ADA1]/60 group-hover:text-[#8C6D58] group-hover:dark:text-[#B18B70]'
                          }`}>
                          <span className="sm:hidden">{index === 0 ? 'Scale' : index === 1 ? 'Rigor' : 'Counsel'}</span>
                          <span className="hidden sm:inline">{index === 0 ? 'Scale & Clarity' : index === 1 ? 'Capital Rigor' : 'Board Counsel'}</span>
                        </span>
                      </div>

                      {/* Animated Progress Bar (GPU-composited scaleX, zero React re-renders) */}
                      <div className="h-1 w-full sm:w-28 md:w-36 rounded-full bg-[#EADFCF] dark:bg-[#211E1B] overflow-hidden">
                        <div
                          ref={(el) => {
                            progressBarRefs.current[index] = el
                          }}
                          className={`h-full w-full origin-left bg-[#8C6D58] dark:bg-[#B18B70] rounded-full will-change-transform ${isActive ? '' : 'transition-transform duration-300'
                            }`}
                          style={{ transform: 'scaleX(0)' }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Prev / Pause / Next Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#EADFCF]/60 dark:border-white/10">
                <span className="text-[11px] font-mono tracking-widest text-[#8C6D58] dark:text-[#B18B70] mr-1 sm:mr-2">
                  <strong className="text-[#1A1412] dark:text-[#F5F0E9]">0{heroSlide + 1}</strong> / 0{heroSlides.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsPaused((prev) => !prev)}
                    title={isPaused ? "Resume auto-play" : "Pause auto-play"}
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D9C7B0] bg-[#FDFBF7] text-[#5C4A3E] shadow-sm transition-all hover:bg-[#F4EFE6] hover:text-[#1A1412] active:scale-95 dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] hover:dark:bg-[#211E1B] hover:dark:text-[#F5F0E9]"
                  >
                    {isPaused ? <Play className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" /> : <Pause className="h-3 w-3 sm:h-3.5 sm:w-3.5" />}
                  </button>

                  <button
                    onClick={prevHeroSlide}
                    aria-label="Previous slide"
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D9C7B0] bg-[#FDFBF7] text-[#5C4A3E] shadow-sm transition-all hover:bg-[#F4EFE6] hover:text-[#1A1412] active:scale-95 dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] hover:dark:bg-[#211E1B] hover:dark:text-[#F5F0E9]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    onClick={nextHeroSlide}
                    aria-label="Next slide"
                    className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#D9C7B0] bg-[#FDFBF7] text-[#5C4A3E] shadow-sm transition-all hover:bg-[#F4EFE6] hover:text-[#1A1412] active:scale-95 dark:border-white/10 dark:bg-[#191715] dark:text-[#B8ADA1] hover:dark:bg-[#211E1B] hover:dark:text-[#F5F0E9]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Subtle warm studio backdrop aura behind desktop portrait (softly deepens for light attire in light mode) */}
        <div
          aria-hidden="true"
          className={`hidden lg:block pointer-events-none absolute right-0 top-0 z-[5] h-full min-h-[820px] w-[54%] xl:w-[56%] transition-opacity duration-1000 ease-in-out ${
            heroSlides[heroSlide]?.lightBackdropGlow ? 'opacity-100 dark:opacity-30' : 'opacity-0'
          }`}
          style={{
            background:
              'radial-gradient(ellipse 68% 66% at 64% 52%, rgba(217, 199, 176, 0.36) 0%, rgba(185, 159, 130, 0.14) 44%, transparent 74%)',
          }}
        />

        {/* Right-Hand Hero Image Carousel for Desktop (Hidden on mobile/tablet to avoid muddy background overlaps) */}
        <div
          className="hidden lg:block pointer-events-none absolute right-0 top-0 z-10 h-full min-h-[820px] w-[54%] xl:w-[56%] select-none opacity-100"
          style={{
            maskImage: 'radial-gradient(circle at 65% 50%, black 35%, rgba(0,0,0,0.5) 60%, transparent 88%), linear-gradient(to top, transparent 0%, black 25%), linear-gradient(to right, transparent 0%, black 20%)',
            maskComposite: 'intersect',
            WebkitMaskImage: 'radial-gradient(circle at 65% 50%, black 35%, rgba(0,0,0,0.5) 60%, transparent 88%), linear-gradient(to top, transparent 0%, black 25%), linear-gradient(to right, transparent 0%, black 20%)',
            WebkitMaskComposite: 'source-in',
          }}
        >
          {heroSlides.map((slide, index) => {
            const isActive = index === heroSlide
            return (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.tag}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-contain object-right-bottom filter transition-[opacity,transform] duration-1000 ease-in-out ${slide.imageClassName || 'contrast-[1.02]'} ${isActive
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-105 pointer-events-none z-0'
                  }`}
              />
            )
          })}
        </div>

        {/* Floating Executive Tag on Bottom Right of the Hero on Desktop */}
        <div className="pointer-events-none absolute bottom-8 right-8 z-20 hidden xl:flex items-center gap-3 rounded-2xl border border-[#382C27]/40 bg-[#1A1412]/80 px-4 py-2.5 text-[#FDFBF7] shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#191715]/90 dark:text-[#F5F0E9]">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <p className="text-[11px] font-semibold tracking-wide">
            {heroSlides[heroSlide].badgePill} • <span className="text-[#D9C7B0] dark:text-[#B18B70]">Juliana Onuh</span>
          </p>
        </div>
      </section>

      <section>
        <Insights />
      </section>

      <ScrollReveal
        as="section"
        aria-labelledby="vision-title"
        className="mx-auto max-auto px-6 py-20 sm:px-10 sm:pb-24 lg:px-40 bg-[radial-gradient(ellipse_at_18%_45%,#fffefa_0%,#FDFBF7_58%,#F4EFE6_100%)] dark:bg-[radial-gradient(ellipse_at_18%_45%,#1c1917_0%,#11100F_58%,#161412_100%)]"
      >
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">

          <div className="group relative lg:col-span-7">
            <div className="relative h-full min-h-[540px] overflow-hidden rounded-3xl border border-[#EADFCF] bg-[#F4EFE6] p-2 shadow-xl dark:border-white/10 dark:bg-[#191715]">

              <div className="relative h-full min-h-[520px] w-full overflow-hidden rounded-2xl">
                {carouselImages.map((image, index) => {
                  const isActive = index === currentSlide
                  return (
                    <img
                      key={index}
                      src={image.src}
                      alt={image.alt}
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-1000 ease-in-out ${isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-105 pointer-events-none z-0'
                        }`}
                    />
                  )
                })}

                {/* Top-Right Modern Slide Indicators */}
                <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-md">
                  {carouselImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentSlide
                        ? 'w-6 bg-[#D9C7B0]'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                        }`}
                    />
                  ))}
                </div>

                {/* Hover Navigation Arrows (Subtle & Elegant) */}
                <div className="absolute inset-y-0 left-3 right-3 z-20 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100
                  pointer-events-none">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous Slide"
                    className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-all
                      hover:bg-black/70 hover:scale-105"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next Slide"
                    className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-all
                      hover:bg-black/70 hover:scale-105"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Floating Profile Badge */}
                <div className="absolute bottom-6 left-6 right-6 z-20 flex items-center justify-between rounded-2xl border border-[#382C27]/60 bg-[#1A1412]/85 p-4 text-[#FDFBF7]
                  shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-[#191715]/90">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#D9C7B0]">Executive Profile</p>
                    <p className="text-sm font-semibold text-[#FDFBF7]">Juliana Onuh • FCCA</p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-400" aria-label="Available for advisory" />
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#42342E]/70 bg-gradient-to-br from-[#1A1412] via-[#2A1E17]
              to-[#120D0B] p-8 text-[#FDFBF7] shadow-2xl sm:p-10 dark:border-white/10 dark:from-[#1E1916] dark:via-[#161210] dark:to-[#0D0B0A]">
              <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-[#8C6D58]/25 blur-3xl transition-all duration-700 group-hover:bg-[#8C6D58]/35" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-[#D9C7B0]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#524138] bg-[#382C27]/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest
                    text-[#D9C7B0]">
                    <Lightbulb className="h-3 w-3 text-[#D9C7B0]" /> Vision & Leadership
                  </span>
                  <Quote className="h-8 w-8 text-[#8C6D58]/40" />
                </div>

                <h2 id="vision-title" className="mb-5 text-2xl font-light leading-snug tracking-tight text-[#FDFBF7] sm:text-3xl">
                  &ldquo;Liberating startups and establishing <span className="font-serif italic text-[#D9C7B0]">sustainable financial resilience</span>.&rdquo;
                </h2>
                <p className="mb-8 text-sm font-normal leading-relaxed text-[#C2B2A3]">
                  Combining institutional accounting rigor with Stanford Seed transformation strategies to unlock capital efficiency, mitigate risk, and scale enterprise growth.
                </p>
              </div>

              <Link
                to="/contact"
                className="relative z-10 inline-flex w-full items-center justify-between rounded-2xl border border-[#4A3B34] bg-[#2C221E]/90 p-4 text-xs font-bold uppercase
                  tracking-wider text-[#FDFBF7] shadow-md transition-all hover:bg-[#382C27] group-hover:border-[#8C6D58]/60 dark:border-white/15 dark:bg-[#2A2420] dark:hover:bg-[#382C27]"
              >
                <span>Schedule Strategic Audit</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#382C27] text-[#D9C7B0] transition-colors group-hover:bg-[#8C6D58] group-hover:text-[#FDFBF7]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#EADFCF] bg-[#F4EFE6] p-6 shadow-sm transition-all hover:border-[#8C6D58]/40 dark:border-white/10 dark:bg-[#191715] hover:dark:border-[#B18B70]/40">
              <div>
                <p className="text-2xl font-extrabold text-[#1A1412] dark:text-[#F5F0E9]">14+ Years</p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D58] dark:text-[#B18B70]">ACCA Fellow Credential</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D9C7B0] bg-[#EADFCF]/60 dark:border-white/10 dark:bg-[#211E1B]">
                <Award className="h-6 w-6 text-[#8C6D58] dark:text-[#B18B70]" />
              </div>
            </div>
          </div>

        </div>
      </ScrollReveal>

      <section className="py-12 pb-24 px-6 bg-[#F5EFE6] min-h-[calc(100vh-80px)] dark:bg-[#11100F]">
        <div className="max-w-7xl mx-auto">
          
           <ScrollReveal className="mb-8 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D58] dark:text-[#B18B70]">Areas of focus</p>
            <h2 id="expertise-title" className="text-3xl font-bold tracking-tight text-[#1A1412] sm:text-4xl dark:text-[#F5F0E9]">Where strategy becomes action</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {competencies.map((card, idx) => {
              const Icon = card.icon
              return (
                <ScrollReveal
                  as="article"
                  key={idx}
                  delay={idx * 65}
                  className="p-8 rounded-3xl bg-[#FDFBF7] border border-[#EADFCF] hover:border-[#8C6D58] transition-all hover:shadow-lg flex flex-col justify-between group motion-lift dark:bg-[#191715] dark:border-white/10 hover:dark:border-[#B18B70]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-[#F4EFE6] text-[#8C6D58] flex items-center justify-center group-hover:bg-[#1A1412] group-hover:text-[#FDFBF7] transition-colors dark:bg-[#211E1B] dark:text-[#B18B70] dark:group-hover:bg-[#B18B70] dark:group-hover:text-[#11100F]">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold text-[#8C6D58]/60 font-mono dark:text-[#B18B70]/70">0{idx + 1}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1A1412] mb-3 group-hover:text-[#8C6D58] transition-colors dark:text-[#F5F0E9] dark:group-hover:text-[#B18B70]">
                      {card.title}
                    </h3>
                    <p className="text-[#5C4A3E] text-sm leading-relaxed dark:text-[#B8ADA1]">
                      {card.desc}
                    </p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          <ScrollReveal as="section" className="p-8 sm:p-12 rounded-3xl bg-[#1A1412] text-[#FDFBF7] flex flex-col sm:flex-row items-center justify-between gap-8 border border-[#382C27] shadow-xl dark:bg-[#191715] dark:border-white/10">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D9C7B0] block mb-2 dark:text-[#B18B70]">
                Advisory Engagement
              </span>
              <h2 className="text-2xl sm:text-3xl font-light">
                Need strategic oversight for your financial restructuring?
              </h2>
            </div>
            <Link
              to="/contact"
              className="motion-arrow inline-flex items-center gap-2 bg-[#8C6D58] hover:bg-[#A3826C] text-[#FDFBF7] font-semibold px-8 py-3.5 rounded-full text-xs uppercase tracking-wider transition-all whitespace-nowrap shadow-md dark:bg-[#B18B70] dark:hover:bg-[#C09A7F] dark:text-[#11100F]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

        </div>
      </section>
    </div>
  )
}

export default About