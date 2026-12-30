import headshotImage from '../assets/red-head-shot.webp'
import image2 from '../assets/black-pose.webp'
import image3 from '../assets/white-pose.webp'

export const heroSlides = [
    {
        id: 'scale-clarity',
        tag: 'Executive Biography & Strategic Vision',
        badge: 'Stanford Seed Transformation',
        titleStart: 'How do you ',
        titleHighlight: 'scale and structure',
        titleEnd: ' your business with absolute clarity?',
        description: 'It begins where financial discipline meets operational courage. Guided by 14+ years as Co-Founder and CFO at Deda Hospital Ltd, I combine institutional governance with dedicated, hands-on advisory-helping visionaries turn complex financial architecture into clear roadmaps for resilient scale.',
        accentQuote: 'Wherever you are on your growth journey, I am here to help you thrive.',
        metric: '14+ Years',
        metricLabel: 'Co-Founder & CFO Leadership',
        image: headshotImage,
        watermark: 'Strategic Vision',
        ctaText: 'Schedule Strategic Audit',
        ctaLink: '/contact',
        badgePill: 'Executive Leadership',
    },
    {
        id: 'capital-resilience',
        tag: 'Capital Strategy & Treasury Governance',
        badge: 'FCCA Fellow Credential',
        titleStart: 'Transforming balance sheets into ',
        titleHighlight: 'sustainable engines',
        titleEnd: ' of capital efficiency.',
        description:
            'Applying global ACCA reporting rigor and advanced treasury governance to eliminate cash flow vulnerabilities, unlock dormant liquidity, and prepare high-growth enterprises for institutional-grade funding rounds.',
        accentQuote: 'Turning balance sheet complexity into your strongest competitive advantage.',
        metric: 'FCCA Fellow',
        metricLabel: 'Global Accounting Governance',
        image: image2,
        watermark: 'Capital Rigor',
        ctaText: 'Explore Financial Advisory',
        ctaLink: '/contact',
        badgePill: 'Financial Architecture',
    },
    {
        id: 'board-advisory',
        tag: 'Executive Governance & Restructuring',
        badge: 'C-Suite & Board Counsel',
        titleStart: 'Guiding visionary founders from ',
        titleHighlight: 'ambitious startup',
        titleEnd: ' to enduring Business.',
        description:
            'Bridging the critical gap between entrepreneurial passion and institutional governance. From structuring internal control frameworks to executive mentorship, I partner with founders to build resilient organizations that outlast market cycles.',
        accentQuote: 'Liberating visionaries to lead with strategic confidence.',
        metric: 'Stanford Seed',
        metricLabel: 'Enterprise Transformation',
        image: image3,
        imageClassName:
            'contrast-[1.03] brightness-[0.98] saturate-[1.02] drop-shadow-[0_18px_36px_rgba(92,74,62,0.16)] dark:brightness-[0.93] dark:contrast-[1.05] dark:drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]',
        mobileBgClassName:
            'bg-gradient-to-b from-[#E5D7C3]/85 via-[#EFE6D8]/70 to-[#DFCEB8]/75 dark:from-[#26221F] dark:to-[#181513]',
        lightBackdropGlow: true,
        watermark: 'Board Governance',
        ctaText: 'Get in Touch',
        ctaLink: '/contact',
        badgePill: 'Board Governance',
    },
]