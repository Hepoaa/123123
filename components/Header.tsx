import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6">
              <rect width="256" height="256" fill="none"></rect>
              <line x1="208" y1="128" x2="128" y2="208" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line>
              <line x1="192" y1="40" x2="40" y2="192" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line>
            </svg>
            <span className="hidden font-bold sm:inline-block">DreamMind AI</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link href="/" className="text-foreground/60 transition-colors hover:text-foreground/80">Home</Link>
            <Link href="/analizar" className="text-foreground/60 transition-colors hover:text-foreground/80">Analizar</Link>
            <Link href="/diccionario" className="text-foreground/60 transition-colors hover:text-foreground/80">Diccionario</Link>
            <Link href="/tendencias" className="text-foreground/60 transition-colors hover:text-foreground/80">Tendencias</Link>
            <Link href="/blog" className="text-foreground/60 transition-colors hover:text-foreground/80">Blog</Link>
            <Link href="/historias" className="text-foreground/60 transition-colors hover:text-foreground/80">Historias</Link>
            <Link href="/contacto" className="text-foreground/60 transition-colors hover:text-foreground/80">Contacto</Link>
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            {/* Search Icon */}
          </div>
          <nav className="flex items-center">
            {/* Dark Mode Toggle */}
            <Link href="/analizar" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4">
              Interpretar sueño
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
