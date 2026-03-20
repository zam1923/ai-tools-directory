import Link from 'next/link'
import type { Tool } from '@/lib/data'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" className={i <= rating ? 'star-filled' : 'star-empty'}>
          <path d="M10 1l2.39 4.84 5.34.78-3.87 3.77.91 5.32L10 13.27l-4.77 2.51.91-5.32L2.27 6.69l5.34-.78L10 1z" fill="currentColor"/>
        </svg>
      ))}
    </div>
  )
}

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tool/${tool.id}`}
      className="group block bg-gray-900 rounded-lg border border-gray-800/50 p-5 hover:border-blue-500/30 hover:bg-gray-900/80 transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors truncate">
            {tool.name}
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">{tool.company}</p>
        </div>
        <span className={`shrink-0 ml-3 text-xs px-2 py-0.5 rounded-full font-medium ${
          tool.pricing.free_tier
            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
            : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
        }`}>
          {tool.pricing.starting_price}
        </span>
      </div>
      <p className="text-sm text-gray-400 line-clamp-2 mb-3">{tool.tagline}</p>
      <div className="flex items-center justify-between">
        <StarRating rating={tool.rating} />
        <span className="text-xs text-gray-600">{tool.category}</span>
      </div>
    </Link>
  )
}
