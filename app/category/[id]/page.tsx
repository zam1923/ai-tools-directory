import { notFound } from 'next/navigation'
import Link from 'next/link'
import { categories, getToolsByCategory } from '@/lib/data'
import ToolCard from '@/components/ToolCard'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return categories.map(cat => ({ id: cat.id }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await p
  const cat = categories.find(c => c.id === params.id)
  if (!cat) return {}
  return {
    title: `Best ${cat.name} AI Tools 2026 — Top ${cat.tool_count} Tools Compared`,
    description: `Find the best ${cat.name.toLowerCase()} AI tools in 2026. Compare features, pricing, and reviews of ${cat.tool_count} tools including free options.`,
    alternates: { canonical: `/category/${cat.id}` },
  }
}

export default async function CategoryPage({ params: p }: { params: Promise<{ id: string }> }) {
  const params = await p
  const cat = categories.find(c => c.id === params.id)
  if (!cat) notFound()

  const categoryTools = getToolsByCategory(cat.id)
  const freeTools = categoryTools.filter(t => t.pricing.free_tier)
  const paidTools = categoryTools.filter(t => !t.pricing.free_tier)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-gray-300">Categories</Link>
        <span>/</span>
        <span className="text-gray-400">{cat.name}</span>
      </nav>

      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          {cat.icon_emoji} Best {cat.name} AI Tools 2026
        </h1>
        <p className="text-base text-gray-400 mt-3 max-w-3xl">{cat.description}</p>
        <p className="text-sm text-gray-500 mt-2">{categoryTools.length} tools found · {freeTools.length} with free tier</p>
      </header>

      {freeTools.length > 0 && (
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Free {cat.name} Tools</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {freeTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>
      )}

      {paidTools.length > 0 && (
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">Premium {cat.name} Tools</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {paidTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">What is the best {cat.name.toLowerCase()} AI tool in 2026?</h3>
            <p className="text-sm text-gray-400 mt-2">
              {categoryTools[0]?.name || 'Various options'} is one of the top-rated {cat.name.toLowerCase()} AI tools, with a {categoryTools[0]?.rating || 4.5}/5 rating. However, the best tool depends on your specific needs and budget.
            </p>
          </div>
          <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
            <h3 className="text-sm font-medium text-gray-200">Are there free {cat.name.toLowerCase()} AI tools?</h3>
            <p className="text-sm text-gray-400 mt-2">
              Yes, {freeTools.length} out of {categoryTools.length} {cat.name.toLowerCase()} tools offer a free tier. {freeTools[0]?.name ? `${freeTools[0].name} is a popular free option.` : ''}
            </p>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: `Best ${cat.name} AI Tools 2026`,
            description: cat.description,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: categoryTools.slice(0, 10).map((tool, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                item: {
                  '@type': 'SoftwareApplication',
                  name: tool.name,
                  url: `https://aitoolweekly.vercel.app/tool/${tool.id}`,
                },
              })),
            },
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
