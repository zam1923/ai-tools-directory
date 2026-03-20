import Link from 'next/link'
import { categories } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="border-t border-gray-800/50 bg-gray-950 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Popular Categories</h3>
            <ul className="space-y-2">
              {categories.slice(0, 8).map(cat => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.id}`} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                    {cat.icon_emoji} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">More Categories</h3>
            <ul className="space-y-2">
              {categories.slice(8, 16).map(cat => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.id}`} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">
                    {cat.icon_emoji} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/tools" className="text-xs text-gray-500 hover:text-gray-300">All AI Tools</Link></li>
              <li><Link href="/compare" className="text-xs text-gray-500 hover:text-gray-300">Compare Tools</Link></li>
              <li><Link href="/best-for" className="text-xs text-gray-500 hover:text-gray-300">By Profession</Link></li>
              <li><Link href="/free-tools" className="text-xs text-gray-500 hover:text-gray-300">Free AI Tools</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Connect</h3>
            <ul className="space-y-2">
              <li><a href="https://youtube.com/@AIToolWeekly" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-500 hover:text-gray-300">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">&copy; {new Date().getFullYear()} AI Tool Weekly. All rights reserved.</p>
          <a href="https://www.perplexity.ai/computer" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-gray-400">
            Created with Perplexity Computer
          </a>
        </div>
      </div>
    </footer>
  )
}
