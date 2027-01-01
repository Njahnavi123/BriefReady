import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FolderKanban, Plus } from 'lucide-react';
import { Button } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

export function BrandLogo() {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#4F46E5] shadow-primary transition-transform motion-safe:group-hover:scale-[1.03]">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="none">
          <path
            d="M6.5 5.5C6.5 4.67 7.17 4 8 4H14.5L18 7.5V18.5C18 19.33 17.33 20 16.5 20H8C7.17 20 6.5 19.33 6.5 18.5V5.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 12.2L11.5 14.2L15.3 10.2"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <span className="text-[15px] font-semibold tracking-tight text-slate-900">
        Brief<span className="text-[#2563EB]">Ready</span>
      </span>
    </Link>
  );
}

export function AppShell({ children }) {
  const location = useLocation();
  const isProjects = location.pathname === '/projects';
  const isNew = location.pathname === '/new';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <BrandLogo />

          <nav className="flex items-center gap-2" aria-label="Primary navigation">
            <Link
              to="/projects"
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium transition-colors',
                isProjects
                  ? 'bg-blue-50 text-[#2563EB]'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              )}
            >
              <FolderKanban className="h-4 w-4" />
              <span>Projects</span>
            </Link>

            {!isNew && (
              <Link to="/new">
                <Button size="sm" className="shadow-primary">
                  <Plus className="h-3.5 w-3.5" />
                  New project
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
