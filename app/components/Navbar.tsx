import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* LOGO AREA */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" title="System Active"></div>
          <Link href="/" className="text-xl font-bold tracking-tighter hover:text-cyan-600 transition-colors">
            BENTLEY_BOND
          </Link>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="flex gap-8 text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-500">
          <Link href="/#projects" className="hover:text-cyan-600 transition-colors">
            // SYSTEMS
          </Link>
          <Link href="/contact" className="hover:text-cyan-600 transition-colors">
            // CONTACT
          </Link>
          <a 
            href="https://github.com/lgg6bentley" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:block hover:text-cyan-600 transition-colors border-l border-zinc-200 pl-8"
          >
            GITHUB_EXT
          </a>
        </div>
      </div>
    </nav>
  );
}
