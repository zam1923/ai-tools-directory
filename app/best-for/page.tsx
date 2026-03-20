import Link from 'next/link'
import { professions } from '@/lib/data'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Best AI Tools by Profession 2026 — Find Tools for Your Job',
  description: 'Find the best AI tools for your profession. Curated recommendations for developers, designers, writers, marketers, doctors, lawyers, and 50+ more professions.',
  alternates: { canonical: '/best-for' },
}

export default function ProfessionsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Best AI Tools by Profession</h1>
        <p className="text-base text-gray-400 mt-3">
          Find the perfect AI tools for your role. Curated recommendations for {professions.length} professions.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {professions.map(prof => (
          <Link
            key={prof.id}
            href={`/best-for/${prof.id}`}
            className="p-5 bg-gray-900 rounded-lg border border-gray-800/50 hover:border-blue-500/30 transition-all group"
          >
            <h2 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">{prof.name}</h2>
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">{prof.description}</p>
            <p className="text-xs text-gray-600 mt-2">{prof.recommended_tool_ids.length} recommended tools</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
