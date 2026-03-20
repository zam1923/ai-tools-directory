import Link from 'next/link'
import { comparisons, getToolById } from '@/lib/data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Compare AI Tools 2026 — Side-by-Side Comparisons',
  description: 'Compare AI tools side by side. Features, pricing, pros & cons. Find the best tool for your needs with our detailed comparisons.',
  alternates: { canonical: '/compare' },
}

export default function CompareIndexPage() {
  // Group by category
  const categoryComps: Record<string, { toolA: string; toolB: string; slug: string }[]> = {}
  
  for (const comp of comparisons) {
    const toolA = getToolById(comp.tool_a_id)
    const toolB = getToolById(comp.tool_b_id)
    if (!toolA || !toolB) continue
    const cat = toolA.category
    if (!categoryComps[cat]) categoryComps[cat] = []
    const sorted = [toolA.id, toolB.id].sort()
    categoryComps[cat].push({
      toolA: toolA.name,
      toolB: toolB.name,
      slug: `${sorted[0]}-vs-${sorted[1]}`,
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Compare AI Tools</h1>
        <p className="text-base text-gray-400 mt-3">
          Side-by-side comparisons of {comparisons.length}+ popular AI tool matchups.
        </p>
      </header>

      {Object.entries(categoryComps).map(([category, comps]) => (
        <section key={category} className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">{category}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {comps.map(c => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all"
              >
                <span className="text-sm font-medium text-gray-200">{c.toolA}</span>
                <span className="text-xs text-gray-500 px-2">VS</span>
                <span className="text-sm font-medium text-gray-200">{c.toolB}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
