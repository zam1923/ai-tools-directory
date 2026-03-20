import Link from 'next/link'
import { categories } from '@/lib/data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Tool Categories 2026 — Browse by Category',
  description: 'Browse AI tools by category. From text generation to video creation, find the best AI tools for every use case.',
  alternates: { canonical: '/categories' },
}

export default function CategoriesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">AI Tool Categories</h1>
        <p className="text-base text-gray-400 mt-3">Browse AI tools organized by {categories.length} categories.</p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map(cat => (
          <Link
            key={cat.id}
            href={`/category/${cat.id}`}
            className="p-5 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all group"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">{cat.icon_emoji}</span>
              <h2 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">{cat.name}</h2>
            </div>
            <p className="text-sm text-gray-400 line-clamp-2">{cat.description}</p>
            <p className="text-xs text-gray-600 mt-2">{cat.tool_count} tools</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
