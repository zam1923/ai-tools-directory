import { tools } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free AI Tools 2026 — Best Free AI Tools Directory',
  description: 'Discover the best free AI tools in 2026. Browse our curated list of AI tools with free tiers, including ChatGPT, Gemini, Canva AI, and more.',
  alternates: { canonical: '/free-tools' },
}

export default function FreeToolsPage() {
  const freeTools = tools.filter(t => t.pricing.free_tier)
  const grouped: Record<string, typeof tools> = {}
  for (const tool of freeTools) {
    if (!grouped[tool.category]) grouped[tool.category] = []
    grouped[tool.category].push(tool)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Free AI Tools</h1>
        <p className="text-base text-gray-400 mt-3">
          {freeTools.length} AI tools with free tiers. No credit card required.
        </p>
      </header>

      {Object.entries(grouped).map(([category, catTools]) => (
        <section key={category} className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">{category}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {catTools.sort((a, b) => b.rating - a.rating).map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
