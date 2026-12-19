import { Lightbulb, ArrowRight, Calendar, Clock } from 'lucide-react'
import { blogPosts } from '../data/blog.data'
import ScrollReveal from '../components/ScrollReveal'


const Blog = () => {
  return (
    <div className="py-16 px-6 bg-[#FDFBF7] dark:bg-[#11100F]">
      <div className="max-w-7xl mx-auto">

        <ScrollReveal className="max-w-3xl mb-16">
              {/* <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EADFCF]/50 border border-[#D9C7B0] text-[#5C4A3E] text-[11px] font-bold uppercase tracking-widest mb-6 dark:border-white/10 dark:bg-[#211E1B] dark:text-[#B8ADA1]">
                <Lightbulb className="w-3.5 h-3.5 text-[#8C6D58]" />
                <span>Thought Leadership & Insights</span>
              </div> */}
          <h1 className="pt-8 text-4xl sm:text-6xl font-extrabold text-[#1A1412] tracking-tight mb-6 dark:text-[#F5F0E9]">
            Executive Perspectives on <span className="font-light italic text-[#8C6D58] dark:text-[#B18B70]">Finance & Growth</span>
          </h1>
          <p className="text-[#5C4A3E] text-lg leading-relaxed dark:text-[#B8ADA1]">
            Articles, strategy notes, and commentary on healthcare finance, enterprise governance, and business scaling.
          </p>
        </ScrollReveal>

        {blogPosts.filter(p => p.featured).map((post, index) => (
          <ScrollReveal key={post.id} as="article" delay={index * 80} className="mb-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#2C221E] via-[#1A1412] to-[#0D0A09] text-[#FDFBF7] shadow-2xl border border-[#3A2D27] motion-lift dark:from-[#211E1B] dark:via-[#191715] dark:to-[#11100F] dark:border-white/10">
            <div className="flex items-center gap-4 text-xs text-[#D9C7B0] font-bold uppercase tracking-widest mb-4">
              <span className="px-3 py-1 rounded-full bg-[#382C27] border border-[#4A3B34] dark:bg-[#2A2420] dark:border-white/10">{post.category}</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 leading-tight">{post.title}</h2>
            <p className="text-[#C2B2A3] text-sm sm:text-base leading-relaxed mb-8 max-w-3xl">{post.excerpt}</p>
            <button className="motion-arrow inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D9C7B0] hover:text-[#FDFBF7] transition-colors">
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </ScrollReveal>
        ))}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.filter(p => !p.featured).map((post, index) => (
            <ScrollReveal key={post.id} as="article" delay={index * 70} className="p-8 rounded-2xl bg-[#F4EFE6] border border-[#EADFCF] hover:border-[#8C6D58] transition-all flex flex-col justify-between motion-lift dark:bg-[#191715] dark:border-white/10 hover:dark:border-[#B18B70]">
              <div>
                <div className="flex items-center justify-between text-xs text-[#8C6D58] font-bold uppercase tracking-widest mb-3 dark:text-[#B18B70]">
                  <span>{post.category}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1A1412] mb-3 leading-snug dark:text-[#F5F0E9]">{post.title}</h3>
                <p className="text-[#5C4A3E] text-sm leading-relaxed mb-6 dark:text-[#B8ADA1]">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-[#EADFCF] dark:border-white/10">
                <span className="text-xs text-[#8C6D58] font-medium dark:text-[#B18B70]">{post.date}</span>
                <button className="motion-arrow inline-flex items-center gap-1 text-xs font-bold text-[#1A1412] hover:text-[#8C6D58] uppercase tracking-wider dark:text-[#F5F0E9] dark:hover:text-[#B18B70]">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Blog