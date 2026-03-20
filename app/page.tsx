import Link from 'next/link'
import { tools, categories, professions } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Tool Weekly — Discover 200+ Best AI Tools for 2026',
  description: 'The most comprehensive AI tools directory. Compare pricing, features, and find the perfect AI tool for developers, designers, writers, marketers, and more.',
  alternates: { canonical: '/' },
}

export default function Home() {
  const topTools = tools.filter(t => t.rating >= 4.5).slice(0, 8)
  const freeTools = tools.filter(t => t.pricing.free_tier).slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 text-center relative">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Find the Best AI Tool <br className="hidden sm:block" />for Any Task
          </h1>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            Discover, compare, and choose from {tools.length}+ AI tools across {categories.length} categories.
            Updated daily with the latest pricing and features.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/tools" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
              Browse All Tools
            </Link>
            <Link href="/compare" className="px-5 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors border border-gray-700">
              Compare Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="text-xl font-semibold text-white mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {categories.map(cat => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className="flex items-center gap-2 p-3 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all text-sm"
            >
              <span className="text-lg">{cat.icon_emoji}</span>
              <span className="text-gray-300 truncate">{cat.name}</span>
              <span className="ml-auto text-xs text-gray-600">{cat.tool_count}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Rated Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Top Rated AI Tools</h2>
          <Link href="/tools" className="text-sm text-blue-400 hover:text-blue-300">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Free Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Free AI Tools</h2>
          <Link href="/free-tools" className="text-sm text-blue-400 hover:text-blue-300">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {freeTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* By Profession */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Best AI Tools by Profession</h2>
          <Link href="/best-for" className="text-sm text-blue-400 hover:text-blue-300">View all →</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {professions.slice(0, 12).map(prof => (
            <Link
              key={prof.id}
              href={`/best-for/${prof.id}`}
              className="p-3 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all text-center"
            >
              <p className="text-sm text-gray-300">{prof.name}</p>
              <p className="text-xs text-gray-600 mt-1">{prof.recommended_tool_ids.length} tools</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Comparisons */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Popular Comparisons</h2>
          <Link href="/compare" className="text-sm text-blue-400 hover:text-blue-300">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { a: 'chatgpt', b: 'claude' },
            { a: 'midjourney', b: 'dall-e-3' },
            { a: 'github-copilot', b: 'cursor' },
            { a: 'jasper', b: 'copy-ai' },
            { a: 'synthesia', b: 'heygen' },
            { a: 'grammarly', b: 'notion-ai' },
          ].map(({ a, b }) => {
            const toolA = tools.find(t => t.id === a)
            const toolB = tools.find(t => t.id === b)
            if (!toolA || !toolB) return null
            return (
              <Link
                key={`${a}-${b}`}
                href={`/compare/${a}-vs-${b}`}
                className="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all"
              >
                <span className="text-sm font-medium text-gray-200">{toolA.name}</span>
                <span className="text-xs text-gray-500 px-2">VS</span>
                <span className="text-sm font-medium text-gray-200">{toolB.name}</span>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'AI Tool Weekly',
            url: 'https://aitoolweekly.vercel.app',
            description: 'The most comprehensive AI tools directory.',
            creator: {
              '@type': 'SoftwareApplication',
              name: 'Perplexity Computer',
              url: 'https://www.perplexity.ai/computer',
            },
          }),
        }}
      />
    </>
  )
}
