import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tools, getToolById } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return tools.map(t => ({ id: t.id }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) return {}
  const altCount = tools.filter(t => t.category === tool.category && t.id !== tool.id).length
  return {
    title: `Best ${tool.name} Alternatives 2026 — ${altCount} Free & Paid Options`,
    description: `Looking for ${tool.name} alternatives? Compare ${altCount} similar ${tool.category.toLowerCase()} tools with features, pricing, and user ratings.`,
    alternates: { canonical: `/alternatives/${tool.id}` },
  }
}

export default async function AlternativesPage({ params: p }: { params: Promise<{ id: string }> }) {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) notFound()

  const alternatives = tools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .sort((a, b) => b.rating - a.rating)

  const freeAlts = alternatives.filter(t => t.pricing.free_tier)
  const paidAlts = alternatives.filter(t => !t.pricing.free_tier)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href={`/tool/${tool.id}`} className="hover:text-gray-300">{tool.name}</Link>
        <span>/</span>
        <span className="text-gray-400">Alternatives</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Best {tool.name} Alternatives in 2026
        </h1>
        <p className="text-base text-gray-400 mt-3 max-w-3xl">
          {tool.name} ({tool.pricing.starting_price}) is a popular {tool.category.toLowerCase()} tool, but it may not be right for everyone.
          Here are {alternatives.length} alternatives to consider.
        </p>
      </header>

      {freeAlts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Free Alternatives to {tool.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {freeAlts.map(t => <ToolCard key={t.id} tool={t} />)}
          </div>
        </section>
      )}

      {paidAlts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Paid Alternatives to {tool.name}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paidAlts.map(t => <ToolCard key={t.id} tool={t} />)}
          </div>
        </section>
      )}

      {/* Comparison Table */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full bg-gray-900 rounded-lg border border-gray-800/50">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Tool</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Free?</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Compare</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800/50 bg-blue-500/5">
                <td className="py-3 px-4 text-sm font-medium text-blue-400">{tool.name}</td>
                <td className="py-3 px-4 text-sm text-gray-300">{tool.pricing.starting_price}</td>
                <td className="py-3 px-4 text-sm">{tool.pricing.free_tier ? <span className="text-green-400">✓</span> : <span className="text-gray-600">✗</span>}</td>
                <td className="py-3 px-4 text-sm text-gray-300">{tool.rating}/5</td>
                <td className="py-3 px-4 text-sm text-gray-500">—</td>
              </tr>
              {alternatives.slice(0, 10).map(alt => {
                const slug = [tool.id, alt.id].sort().join('-vs-')
                return (
                  <tr key={alt.id} className="border-b border-gray-800/50">
                    <td className="py-3 px-4"><Link href={`/tool/${alt.id}`} className="text-sm text-gray-300 hover:text-blue-400">{alt.name}</Link></td>
                    <td className="py-3 px-4 text-sm text-gray-300">{alt.pricing.starting_price}</td>
                    <td className="py-3 px-4 text-sm">{alt.pricing.free_tier ? <span className="text-green-400">✓</span> : <span className="text-gray-600">✗</span>}</td>
                    <td className="py-3 px-4 text-sm text-gray-300">{alt.rating}/5</td>
                    <td className="py-3 px-4"><Link href={`/compare/${slug}`} className="text-xs text-blue-400 hover:text-blue-300">Compare →</Link></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
