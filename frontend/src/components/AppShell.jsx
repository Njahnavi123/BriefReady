import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FolderKanban, Home, Menu, PanelLeftClose, PanelLeftOpen, Plus, PlusCircle, X } from 'lucide-react';
import { MentorDrawer } from '@/components/MentorDrawer';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/new', label: 'New project', icon: PlusCircle },
];

export function BrandLogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 group focus:outline-none"
    >
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F7F8A] shadow-primary transition-transform motion-safe:group-hover:scale-[1.03]">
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
      <span className="text-[15px] font-semibold tracking-tight text-[#F8FAFC]">
        Brief<span className="text-indigo-400">Ready</span>
      </span>
    </Link>
  );
}

function SidebarContent({ pathname, onNavigate }) {
  return (
    <div className="flex h-full flex-col bg-[#071921]">
      <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
        <BrandLogo onClick={onNavigate} />
        <button
          type="button"
          onClick={onNavigate}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Sidebar navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.to === '/'
              ? pathname === '/'
              : item.to === '/projects'
              ? pathname === '/projects' || pathname.startsWith('/projects/')
              : pathname === item.to;

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                active
                  ? 'border border-indigo-500/35 bg-indigo-500/15 text-[#F8FAFC]'
                  : 'border border-transparent text-[#9DBBC0] hover:bg-slate-800/70 hover:text-[#F8FAFC]'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0',
                  active ? 'text-indigo-400' : 'text-slate-500'
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-800/80 p-4">
        <p className="text-[11px] leading-relaxed text-slate-500">
          Keep what the client said separate from what is unknown.
        </p>
      </div>
    </div>
  );
}

export function AppShell({ children }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const isLanding = location.pathname === '/';

  if (isLanding) {
    return (
      <div className="min-h-screen text-[#F8FAFC]">
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#071921]/95 no-print">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <BrandLogo />
            <nav className="flex items-center gap-2 sm:gap-4">
              <Link to="/projects" className="text-sm font-medium text-[#9DBBC0] hover:text-[#22D3EE]">
                Projects
              </Link>
              <Link to="/new" className="inline-flex items-center gap-1.5 rounded-lg bg-[#22D3EE] px-3 py-2 text-sm font-semibold text-[#071921] hover:bg-[#67E8F9]">
                <Plus className="h-4 w-4" />
                New project
              </Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <MentorDrawer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row text-[#F8FAFC]">
      {/* Desktop left sidebar */}
      <aside className={cn('hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex-col lg:border-r lg:border-slate-800/80 no-print', collapsed ? 'lg:hidden' : 'lg:flex lg:w-60')}>
        <SidebarContent pathname={location.pathname} />
      </aside>

      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        className={cn('fixed top-4 z-40 hidden rounded-lg border border-slate-700 bg-[#071921] p-2 text-[#22D3EE] lg:block no-print', collapsed ? 'left-3' : 'left-[13.75rem]')}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
      </button>

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-800/80 bg-[#071921]/95 px-4 backdrop-blur-md lg:hidden no-print">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg border border-slate-800 bg-[#0C252C] p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
            aria-label="Open navigation menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <BrandLogo />
        </div>
      </header>

      {/* Mobile slide-over sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden no-print" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-64 max-w-[80vw] flex-col border-r border-slate-800 bg-[#071921] shadow-modal">
            <SidebarContent
              pathname={location.pathname}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className={cn('flex-1 min-w-0 print-reset', collapsed ? 'lg:pl-14' : 'lg:pl-60')}>{children}</main>

      {/* Persistent floating BriefReady Mentor drawer */}
      <MentorDrawer />
    </div>
  );
}
