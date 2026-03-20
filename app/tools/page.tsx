import { tools, categories } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'All AI Tools Directory 2026 — Browse 200+ Tools',
  description: 'Browse our complete directory of 200+ AI tools. Filter by category, pricing, and rating. Updated daily with the latest AI tools.',
  alternates: { canonical: '/tools' },
}

export default function AllToolsPage() {
  const grouped: Record<string, typeof tools> = {}
  for (const tool of tools) {
    if (!grouped[tool.category]) grouped[tool.category] = []
    grouped[tool.category].push(tool)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">All AI Tools</h1>
        <p className="text-base text-gray-400 mt-3">{tools.length} tools across {categories.length} categories. Updated daily.</p>
      </header>

      {/* Category jump links */}
      <div className="flex flex-wrap gap-2 mb-10">
        {Object.keys(grouped).map(cat => (
          <a
            key={cat}
            href={`#${cat.toLowerCase().replace(/\s+/g, '-')}`}
            className="text-xs px-3 py-1.5 bg-gray-900 text-gray-400 rounded-full border border-gray-800/50 hover:border-blue-500/30 hover:text-blue-400 transition-colors"
          >
            {cat} ({grouped[cat].length})
          </a>
        ))}
      </div>

      {Object.entries(grouped).map(([category, catTools]) => (
        <section key={category} id={category.toLowerCase().replace(/\s+/g, '-')} className="mb-12">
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
