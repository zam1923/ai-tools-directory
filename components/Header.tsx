import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-label="AI Tool Weekly logo">
              <rect width="28" height="28" rx="6" fill="#3b82f6"/>
              <path d="M8 20L14 8L20 20" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="14" cy="18" r="1.5" fill="white"/>
            </svg>
            AI Tool Weekly
          </Link>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-400">
            <Link href="/tools" className="hover:text-white transition-colors">All Tools</Link>
            <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
            <Link href="/compare" className="hover:text-white transition-colors">Compare</Link>
            <Link href="/best-for" className="hover:text-white transition-colors">By Profession</Link>
          </nav>
          <Link
            href="/tools"
            className="sm:hidden text-sm text-gray-400 hover:text-white"
          >
            Browse
          </Link>
        </div>
      </div>
    </header>
  )
}
