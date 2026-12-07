import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tools, getToolById } from '@/lib/data'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return tools.map(t => ({ id: t.id }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) return {}
  return {
    title: `${tool.name} Pricing 2026 — Plans, Costs & Free Tier`,
    description: `${tool.name} pricing in 2026: starting at ${tool.pricing.starting_price}. ${tool.pricing.free_tier ? 'Free tier available.' : 'No free tier.'} Compare plans and find the best value.`,
    alternates: { canonical: `/pricing/${tool.id}` },
  }
}

export default async function PricingPage({ params: p }: { params: Promise<{ id: string }> }) {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) notFound()

  const sameCategoryTools = tools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, 5)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href={`/tool/${tool.id}`} className="hover:text-gray-300">{tool.name}</Link>
        <span>/</span>
        <span className="text-gray-400">Pricing</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">{tool.name} Pricing 2026</h1>
        <p className="text-base text-gray-400 mt-3">
          Everything you need to know about {tool.name} pricing, plans, and costs in 2026.
        </p>
      </header>

      <section className="mb-10">
        <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-6">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <p className="text-xs text-gray-500 uppercase mb-1">Starting Price</p>
              <p className="text-2xl font-bold text-white">{tool.pricing.starting_price}</p>
            </div>
            <div className="text-center p-4">
              <p className="text-xs text-gray-500 uppercase mb-1">Free Tier</p>
              <p className={`text-2xl font-bold ${tool.pricing.free_tier ? 'text-green-400' : 'text-gray-500'}`}>
                {tool.pricing.free_tier ? 'Yes' : 'No'}
              </p>
            </div>
            <div className="text-center p-4">
              <p className="text-xs text-gray-500 uppercase mb-1">Model</p>
              <p className="text-2xl font-bold text-white capitalize">{tool.pricing.pricing_model}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">What You Get</h2>
        <ul className="space-y-2">
          {tool.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
              <span className="text-blue-400 mt-0.5">✓</span> {f}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Is {tool.name} Worth the Price?</h2>
        <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
          <p className="text-sm text-gray-400 leading-relaxed">
            {tool.name} ({tool.pricing.starting_price}) is best suited for {tool.best_for.join(' and ')}.
            {tool.pricing.free_tier ? ` It offers a free tier, so you can try it before committing.` : ` While there's no free tier, the features justify the investment for serious users.`}
            {' '}Rated {tool.rating}/5 by users, {tool.pros[0]?.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Price Comparison */}
      {sameCategoryTools.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">Price Comparison with Similar Tools</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-900 rounded-lg border border-gray-800/50">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Tool</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Free Tier</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800/50 bg-blue-500/5">
                  <td className="py-3 px-4 text-sm font-medium text-blue-400">{tool.name}</td>
                  <td className="py-3 px-4 text-sm text-gray-300">{tool.pricing.starting_price}</td>
                  <td className="py-3 px-4 text-sm">{tool.pricing.free_tier ? <span className="text-green-400">✓</span> : <span className="text-gray-600">✗</span>}</td>
                  <td className="py-3 px-4 text-sm text-gray-300">{tool.rating}/5</td>
                </tr>
                {sameCategoryTools.map(t => (
                  <tr key={t.id} className="border-b border-gray-800/50">
                    <td className="py-3 px-4"><Link href={`/pricing/${t.id}`} className="text-sm text-gray-300 hover:text-blue-400">{t.name}</Link></td>
                    <td className="py-3 px-4 text-sm text-gray-300">{t.pricing.starting_price}</td>
                    <td className="py-3 px-4 text-sm">{t.pricing.free_tier ? <span className="text-green-400">✓</span> : <span className="text-gray-600">✗</span>}</td>
                    <td className="py-3 px-4 text-sm text-gray-300">{t.rating}/5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <div className="text-center">
        <a
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          Check {tool.name} Pricing →
        </a>
      </div>
    </div>
  )
}
