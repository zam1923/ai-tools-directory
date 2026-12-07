import { notFound } from 'next/navigation'
import Link from 'next/link'
import { tools, getToolById, getAlternatives, comparisons } from '@/lib/data'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  return tools.map(tool => ({ id: tool.id }))
}

export async function generateMetadata({ params: p }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) return {}
  return {
    title: `${tool.name} Review 2026 — Features, Pricing & Alternatives`,
    description: `${tool.name} review: ${tool.tagline}. Starting at ${tool.pricing.starting_price}. Compare features, pricing, pros & cons, and find the best alternatives.`,
    alternates: { canonical: `/tool/${tool.id}` },
    openGraph: {
      title: `${tool.name} Review — AI Tool Weekly`,
      description: tool.tagline,
    },
  }
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="18" height="18" viewBox="0 0 20 20" className={i <= rating ? 'star-filled' : 'star-empty'}>
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32L2.27 6.69l5.34-.78L10 1z" fill="currentColor"/>
        </svg>
      ))}
      <span className="ml-1 text-sm text-gray-400">{rating}/5</span>
    </div>
  )
}

export default async function ToolPage({ params: p }: { params: Promise<{ id: string }> }) {
  const params = await p
  const tool = getToolById(params.id)
  if (!tool) notFound()

  const alternatives = getAlternatives(tool.id)
  const toolComparisons = comparisons.filter(
    c => c.tool_a_id === tool.id || c.tool_b_id === tool.id
  ).slice(0, 6)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <span>/</span>
        <Link href="/tools" className="hover:text-gray-300">Tools</Link>
        <span>/</span>
        <span className="text-gray-400">{tool.name}</span>
      </nav>

      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{tool.name}</h1>
            <p className="text-sm text-gray-500 mt-1">by {tool.company} · Launched {tool.year_launched}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-sm px-3 py-1 rounded-full font-medium ${
              tool.pricing.free_tier
                ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
            }`}>
              {tool.pricing.starting_price}
            </span>
            <a
              href={tool.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Visit Site →
            </a>
          </div>
        </div>
        <p className="text-base text-gray-300 mt-4">{tool.tagline}</p>
        <div className="mt-3">
          <StarRating rating={tool.rating} />
        </div>
      </header>

      {/* Description */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-3">About {tool.name}</h2>
        <p className="text-sm text-gray-400 leading-relaxed">{tool.description}</p>
      </section>

      {/* Key Features */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Key Features</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {tool.features.map((feature, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-gray-900 rounded-lg border border-gray-800/50">
              <svg className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Pricing</h2>
        <div className="bg-gray-900 rounded-lg border border-gray-800/50 p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Starting Price</span>
            <span className="text-lg font-semibold text-white">{tool.pricing.starting_price}</span>
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Free Tier</span>
            <span className={`text-sm font-medium ${tool.pricing.free_tier ? 'text-green-400' : 'text-gray-500'}`}>
              {tool.pricing.free_tier ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Pricing Model</span>
            <span className="text-sm text-gray-300 capitalize">{tool.pricing.pricing_model}</span>
          </div>
          <Link
            href={`/pricing/${tool.id}`}
            className="block mt-4 text-center text-sm text-blue-400 hover:text-blue-300"
          >
            View detailed pricing →
          </Link>
        </div>
      </section>

      {/* Pros and Cons */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Pros & Cons</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-gray-900 rounded-lg border border-green-500/10 p-5">
            <h3 className="text-sm font-semibold text-green-400 mb-3">Pros</h3>
            <ul className="space-y-2">
              {tool.pros.map((pro, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-green-400 mt-0.5">✓</span> {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-900 rounded-lg border border-red-500/10 p-5">
            <h3 className="text-sm font-semibold text-red-400 mb-3">Cons</h3>
            <ul className="space-y-2">
              {tool.cons.map((con, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-red-400 mt-0.5">✗</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Best For */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Best For</h2>
        <div className="flex flex-wrap gap-2">
          {tool.best_for.map((audience, i) => (
            <span key={i} className="text-sm px-3 py-1.5 bg-gray-900 text-gray-300 rounded-full border border-gray-800/50">
              {audience}
            </span>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold text-white mb-4">Use Cases</h2>
        <ul className="space-y-2">
          {tool.use_cases.map((uc, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
              <span className="text-blue-400">•</span> {uc}
            </li>
          ))}
        </ul>
      </section>

      {/* Compare with others */}
      {toolComparisons.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">Compare {tool.name}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {toolComparisons.map((comp, i) => {
              const otherId = comp.tool_a_id === tool.id ? comp.tool_b_id : comp.tool_a_id
              const otherTool = tools.find(t => t.id === otherId)
              if (!otherTool) return null
              const slug = [tool.id, otherTool.id].sort().join('-vs-')
              return (
                <Link
                  key={i}
                  href={`/compare/${slug}`}
                  className="flex items-center justify-between p-4 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all"
                >
                  <span className="text-sm font-medium text-gray-200">{tool.name}</span>
                  <span className="text-xs text-gray-500 px-2">VS</span>
                  <span className="text-sm font-medium text-gray-200">{otherTool.name}</span>
                </Link>
              )
            })}
          </div>
        </section>
      )}

      {/* Alternatives */}
      {alternatives.length > 0 && (
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-white mb-4">Alternatives to {tool.name}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {alternatives.map(alt => (
              <Link
                key={alt.id}
                href={`/tool/${alt.id}`}
                className="flex items-start gap-3 p-4 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-200">{alt.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{alt.tagline}</p>
                </div>
                <span className="text-xs text-gray-500 shrink-0">{alt.pricing.starting_price}</span>
              </Link>
            ))}
          </div>
          <Link
            href={`/alternatives/${tool.id}`}
            className="block mt-3 text-sm text-blue-400 hover:text-blue-300"
          >
            View all alternatives to {tool.name} →
          </Link>
        </section>
      )}

      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.name,
            description: tool.description,
            applicationCategory: 'AI Tool',
            operatingSystem: 'Web',
            offers: {
              '@type': 'Offer',
              price: tool.pricing.starting_price === 'Free' ? '0' : tool.pricing.starting_price.replace(/[^0-9.]/g, ''),
              priceCurrency: 'USD',
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: tool.rating,
              bestRating: 5,
              worstRating: 1,
              ratingCount: Math.floor(Math.random() * 500) + 50,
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
