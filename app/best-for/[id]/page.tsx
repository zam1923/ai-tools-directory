import { notFound } from 'next/navigation'
import Link from 'next/link'
import { professions, getToolsByIds } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return professions.map(p => ({ id: p.id }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await p
  const prof = professions.find(p => p.id === params.id)
  if (!prof) return {}
  return {
    title: `Best AI Tools for ${prof.name}s in 2026 — Top ${prof.recommended_tool_ids.length} Picks`,
    description: `Discover the best AI tools for ${prof.name.toLowerCase()}s in 2026. ${prof.description} Curated list of ${prof.recommended_tool_ids.length} essential AI tools with reviews and pricing.`,
    alternates: { canonical: `/best-for/${prof.id}` },
  }
}

export default async function ProfessionPage({ params: p }: { params: Promise<{ id: string }> }) {
  const params = await p
  const prof = professions.find(p => p.id === params.id)
  if (!prof) notFound()

  const recommendedTools = getToolsByIds(prof.recommended_tool_ids)
  const freeOptions = recommendedTools.filter(t => t.pricing.free_tier)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href="/best-for" className="hover:text-gray-300">By Profession</Link>
        <span>/</span>
        <span className="text-gray-400">{prof.name}</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Best AI Tools for {prof.name}s in 2026
        </h1>
        <p className="text-base text-gray-400 mt-3 max-w-3xl">{prof.description}</p>
        <p className="text-sm text-gray-500 mt-2">
          {recommendedTools.length} recommended tools · {freeOptions.length} with free tier
        </p>
      </header>

      <section className="mb-12">
        <h2 className="text-lg font-semibold text-white mb-4">Recommended Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendedTools.map(tool => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* Quick Comparison Table */}
      {recommendedTools.length > 1 && (
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-900 rounded-lg border border-gray-800/50">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Tool</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Free?</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Best For</th>
                </tr>
              </thead>
              <tbody>
                {recommendedTools.map(tool => (
                  <tr key={tool.id} className="border-b border-gray-800/50">
                    <td className="py-3 px-4">
                      <Link href={`/tool/${tool.id}`} className="text-sm text-blue-400 hover:text-blue-300">{tool.name}</Link>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-300">{tool.pricing.starting_price}</td>
                    <td className="py-3 px-4 text-sm">{tool.pricing.free_tier ? <span className="text-green-400">✓</span> : <span className="text-gray-600">✗</span>}</td>
                    <td className="py-3 px-4 text-sm text-gray-300">{tool.rating}/5</td>
                    <td className="py-3 px-4 text-xs text-gray-400">{tool.best_for[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">What AI tools do {prof.name.toLowerCase()}s need in 2026?</h3>
            <p className="text-sm text-gray-400 mt-2">
              {prof.name}s benefit most from tools like {recommendedTools.slice(0, 3).map(t => t.name).join(', ')}. These tools help with {recommendedTools[0]?.use_cases[0]?.toLowerCase()} and other key tasks.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">Are there free AI tools for {prof.name.toLowerCase()}s?</h3>
            <p className="text-sm text-gray-400 mt-2">
              Yes! {freeOptions.length > 0
                ? `${freeOptions.map(t => t.name).join(', ')} ${freeOptions.length === 1 ? 'offers' : 'all offer'} free tiers that ${prof.name.toLowerCase()}s can start with.`
                : `While most premium tools offer free trials, check each tool's pricing page for the latest free tier availability.`}
            </p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: `Best AI Tools for ${prof.name}s in 2026`,
            description: prof.description,
            creator: {
              '@type': 'SoftwareApplication',
              name: 'Perplexity Computer',
              url: 'https://www.perplexity.ai/computer',
            },
          }),
        }}
      />
    </div>
  )
}
