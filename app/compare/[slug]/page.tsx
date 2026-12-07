import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tools, comparisons, getToolById } from '@/lib/data'
import type { Metadata } from 'next'

function getAllComparisonSlugs() {
  const slugs: string[] = []
  // From explicit comparisons
  for (const comp of comparisons) {
    const sorted = [comp.tool_a_id, comp.tool_b_id].sort()
    slugs.push(`${sorted[0]}-vs-${sorted[1]}`)
  }
  // Also generate from same-category tools (top pairs)
  const catGroups: Record<string, string[]> = {}
  for (const t of tools) {
    if (!catGroups[t.category]) catGroups[t.category] = []
    catGroups[t.category].push(t.id)
  }
  for (const ids of Object.values(catGroups)) {
    for (let i = 0; i < Math.min(ids.length, 10); i++) {
      for (let j = i + 1; j < Math.min(ids.length, 10); j++) {
        const sorted = [ids[i], ids[j]].sort()
        slugs.push(`${sorted[0]}-vs-${sorted[1]}`)
      }
    }
  }
  return Array.from(new Set(slugs))
}

export async function generateStaticParams() {
  return getAllComparisonSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await p
  const parts = params.slug.split('-vs-')
  if (parts.length !== 2) return {}
  const toolA = getToolById(parts[0])
  const toolB = getToolById(parts[1])
  if (!toolA || !toolB) return {}
  return {
    title: `${toolA.name} vs ${toolB.name} — Which Is Better in 2026?`,
    description: `Detailed comparison of ${toolA.name} vs ${toolB.name}. Compare features, pricing (${toolA.pricing.starting_price} vs ${toolB.pricing.starting_price}), pros & cons, and find out which is the better choice.`,
    alternates: { canonical: `/compare/${params.slug}` },
  }
}

function ComparisonRow({ label, valueA, valueB }: { label: string; valueA: string; valueB: string }) {
  return (
    <tr className="border-b border-gray-800/50">
      <td className="py-3 px-4 text-sm text-gray-400 font-medium">{label}</td>
      <td className="py-3 px-4 text-sm text-gray-300">{valueA}</td>
      <td className="py-3 px-4 text-sm text-gray-300">{valueB}</td>
    </tr>
  )
}

export default async function ComparePage({ params: p }: { params: Promise<{ slug: string }> }) {
  const params = await p
  const parts = params.slug.split('-vs-')
  if (parts.length !== 2) notFound()
  const toolA = getToolById(parts[0])
  const toolB = getToolById(parts[1])
  if (!toolA || !toolB) notFound()

  const comp = comparisons.find(
    c => (c.tool_a_id === toolA.id && c.tool_b_id === toolB.id) ||
         (c.tool_a_id === toolB.id && c.tool_b_id === toolA.id)
  )

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href="/compare" className="hover:text-gray-300">Compare</Link>
        <span>/</span>
        <span className="text-gray-400">{toolA.name} vs {toolB.name}</span>
      </nav>

      <header className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          {toolA.name} vs {toolB.name}
        </h1>
        <p className="text-base text-gray-400 mt-3">
          A detailed comparison to help you choose the right tool in 2026
        </p>
      </header>

      {/* Quick Comparison Cards */}
      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {[toolA, toolB].map(tool => (
          <div key={tool.id} className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <Link href={`/tool/${tool.id}`} className="text-lg font-semibold text-white hover:text-blue-400 transition-colors">{tool.name}</Link>
            <p className="text-xs text-gray-500 mt-0.5">{tool.company}</p>
            <p className="text-sm text-gray-400 mt-2">{tool.tagline}</p>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-sm font-medium text-blue-400">{tool.pricing.starting_price}</span>
              <span className="text-sm text-gray-500">·</span>
              <span className="text-sm text-gray-500">{tool.rating}/5</span>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Table */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Feature Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full bg-gray-900 rounded-lg border border-gray-800/50">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase">Feature</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-blue-400 uppercase">{toolA.name}</th>
                <th className="py-3 px-4 text-left text-xs font-medium text-blue-400 uppercase">{toolB.name}</th>
              </tr>
            </thead>
            <tbody>
              <ComparisonRow label="Starting Price" valueA={toolA.pricing.starting_price} valueB={toolB.pricing.starting_price} />
              <ComparisonRow label="Free Tier" valueA={toolA.pricing.free_tier ? '✓ Yes' : '✗ No'} valueB={toolB.pricing.free_tier ? '✓ Yes' : '✗ No'} />
              <ComparisonRow label="Pricing Model" valueA={toolA.pricing.pricing_model} valueB={toolB.pricing.pricing_model} />
              <ComparisonRow label="Rating" valueA={`${toolA.rating}/5`} valueB={`${toolB.rating}/5`} />
              <ComparisonRow label="Category" valueA={toolA.category} valueB={toolB.category} />
              <ComparisonRow label="Company" valueA={toolA.company} valueB={toolB.company} />
              <ComparisonRow label="Year Launched" valueA={String(toolA.year_launched)} valueB={String(toolB.year_launched)} />
            </tbody>
          </table>
        </div>
      </section>

      {/* Features Side by Side */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Key Features</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[toolA, toolB].map(tool => (
            <div key={tool.id} className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
              <h3 className="text-sm font-semibold text-blue-400 mb-3">{tool.name}</h3>
              <ul className="space-y-2">
                {tool.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    <span className="text-blue-400 mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pros & Cons */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Pros & Cons</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[toolA, toolB].map(tool => (
            <div key={tool.id} className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-200">{tool.name}</h3>
              <div className="bg-gray-900 rounded-lg border border-green-500/10 p-4">
                <ul className="space-y-1.5">
                  {tool.pros.map((p, i) => (
                    <li key={i} className="text-sm text-gray-300"><span className="text-green-400">✓</span> {p}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-900 rounded-lg border border-red-500/10 p-4">
                <ul className="space-y-1.5">
                  {tool.cons.map((c, i) => (
                    <li key={i} className="text-sm text-gray-300"><span className="text-red-400">✗</span> {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Summary */}
      {comp && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">Verdict</h2>
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <p className="text-sm text-gray-400 leading-relaxed">{comp.comparison_summary}</p>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">Which is cheaper, {toolA.name} or {toolB.name}?</h3>
            <p className="text-sm text-gray-400 mt-2">
              {toolA.name} starts at {toolA.pricing.starting_price}, while {toolB.name} starts at {toolB.pricing.starting_price}.
              {toolA.pricing.free_tier && toolB.pricing.free_tier
                ? ' Both offer a free tier.'
                : toolA.pricing.free_tier
                ? ` ${toolA.name} offers a free tier.`
                : toolB.pricing.free_tier
                ? ` ${toolB.name} offers a free tier.`
                : ' Neither offers a free tier.'}
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">Which is better, {toolA.name} or {toolB.name}?</h3>
            <p className="text-sm text-gray-400 mt-2">
              {toolA.name} (rated {toolA.rating}/5) excels at {toolA.use_cases[0]?.toLowerCase()}, while {toolB.name} (rated {toolB.rating}/5) is best for {toolB.use_cases[0]?.toLowerCase()}. The best choice depends on your specific needs.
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
            headline: `${toolA.name} vs ${toolB.name}: Detailed Comparison 2026`,
            description: `Compare ${toolA.name} and ${toolB.name} features, pricing, and ratings.`,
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
