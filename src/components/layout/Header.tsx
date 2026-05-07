import { Search, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onSearch: (query: string) => void;
}

export function Header({ onSearch }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('header-search');
        searchInput?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" className="text-foreground">
                <path d="M8 1L16 15H0L8 1Z" />
              </svg>
              <span className="font-medium tracking-tight text-lg">Skills</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="/topic" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Topics
            </a>
            <a href="/official" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Official
            </a>
            <a href="/audits" className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5">
              Audits
            </a>
            <a href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Docs
            </a>
          </nav>

          <div className="hidden md:block relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              id="header-search"
              type="text"
              placeholder="Search skills..."
              value={searchValue}
              onChange={handleSearchChange}
              className="w-64 pl-9 pr-12 py-1.5 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-muted-foreground transition-colors"
            />
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-xs text-muted-foreground bg-border/50 rounded">
              ⌘K
            </kbd>
          </div>

          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border px-4 py-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search skills..."
              value={searchValue}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 bg-background border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-muted-foreground"
            />
          </div>
          <nav className="flex flex-col gap-2">
            <a href="/topic" className="text-sm text-muted-foreground hover:text-foreground py-2">
              Topics
            </a>
            <a href="/official" className="text-sm text-muted-foreground hover:text-foreground py-2">
              Official
            </a>
            <a href="/audits" className="text-sm text-muted-foreground hover:text-foreground py-2">
              Audits
            </a>
            <a href="/docs" className="text-sm text-muted-foreground hover:text-foreground py-2">
              Docs
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}