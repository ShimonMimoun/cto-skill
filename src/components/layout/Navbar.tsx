'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react';
import {
  Search, Menu, X, ChevronDown, Settings, LogOut,
  BookOpen, Zap, Puzzle, Bot, FileText, Anchor, Plus, Bell
} from 'lucide-react';

const navLinks = [
  { href: '/explore', label: 'Explore', icon: Search },
  { href: '/hooks', label: 'Hooks', icon: Anchor },
  { href: '/steering', label: 'Steering', icon: BookOpen },
  { href: '/mcp', label: 'MCP Servers', icon: Puzzle },
  { href: '/powers', label: 'Powers', icon: Zap },
  { href: '/agents', label: 'Agents', icon: Bot },
  { href: '/specs', label: 'Specs', icon: FileText },
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const userInitial = session?.user?.name?.charAt(0).toUpperCase() || 'U';

  return (
    <header className="navbar">
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--navbar-height);
          z-index: 100;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          background: rgba(10,10,15,0.85);
          border-bottom: 1px solid var(--border-subtle);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-right: 8px;
          flex-shrink: 0;
        }

        .navbar-logo {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          box-shadow: 0 4px 15px rgba(162,59,108,0.4);
        }

        .navbar-brand-text {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .navbar-nav {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 12px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255,255,255,0.05);
        }

        .nav-link.active {
          color: var(--text-accent);
          background: rgba(162,59,108,0.1);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
          flex-shrink: 0;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          padding: 6px 14px;
          width: 220px;
          transition: all var(--transition-fast);
        }

        .search-bar:focus-within {
          border-color: var(--accent-primary);
          background: rgba(162,59,108,0.05);
          width: 280px;
        }

        .search-bar input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-size: 13px;
          font-family: var(--font-sans);
          width: 100%;
        }

        .search-bar input::placeholder { color: var(--text-muted); }

        .user-menu-wrapper { position: relative; }

        .user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 6px;
          border-radius: var(--radius-full);
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-fast);
          cursor: pointer;
        }

        .user-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: var(--border-primary);
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: var(--bg-card);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-lg);
          padding: 8px;
          min-width: 220px;
          box-shadow: var(--shadow-lg);
          animation: fadeIn 0.15s ease;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          cursor: pointer;
          width: 100%;
          text-align: left;
        }

        .dropdown-item:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
        }

        .dropdown-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: 6px 0;
        }

        .mobile-toggle {
          display: none;
          padding: 8px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .mobile-toggle:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
        }

        .mobile-nav {
          display: none;
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-subtle);
          padding: 16px;
          overflow-y: auto;
          flex-direction: column;
          gap: 4px;
          z-index: 99;
        }

        .mobile-nav.open { display: flex; }

        @media (max-width: 1024px) {
          .navbar-nav { display: none; }
          .search-bar { display: none; }
          .mobile-toggle { display: flex; }
        }

        @media (max-width: 640px) {
          .navbar-brand-text { display: none; }
        }
      `}</style>

      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          <div className="navbar-logo">🏗️</div>
          <span className="navbar-brand-text gradient-text">CTO Hub</span>
        </Link>

        <nav className="navbar-nav">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`nav-link ${pathname === href || pathname.startsWith(href + '/') ? 'active' : ''}`}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="navbar-actions">
          <div className="search-bar">
            <Search size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  window.location.href = `/explore?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
            />
          </div>

          {session ? (
            <>
              <Link href="/submit" className="btn btn-primary btn-sm">
                <Plus size={14} />
                Submit
              </Link>
              <button className="btn btn-icon btn-ghost" title="Notifications">
                <Bell size={16} />
              </button>
              <div className="user-menu-wrapper" ref={userMenuRef}>
                <button className="user-btn" onClick={() => setUserMenuOpen(!userMenuOpen)}>
                  <div className="avatar avatar-sm">
                    {session.user?.image ? (
                      <img src={session.user.image} alt={session.user.name || ''} />
                    ) : (
                      userInitial
                    )}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                    {session.user?.name?.split(' ')[0]}
                  </span>
                  <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} />
                </button>

                {userMenuOpen && (
                  <div className="dropdown-menu">
                    <div style={{ padding: '8px 12px 12px' }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
                        {session.user?.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{session.user?.email}</div>
                    </div>
                    <div className="dropdown-divider" />
                    <Link href="/profile" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      <BookOpen size={14} /> My Assets
                    </Link>
                    <Link href="/collections" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      <FileText size={14} /> Collections
                    </Link>
                    <Link href="/settings" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      <Settings size={14} /> Settings
                    </Link>
                    <div className="dropdown-divider" />
                    <button
                      className="dropdown-item"
                      onClick={() => signOut({ callbackUrl: '/' })}
                      style={{ color: 'var(--accent-danger)' }}
                    >
                      <LogOut size={14} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link href="/auth/signin" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/auth/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`nav-link ${pathname === href ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
            style={{ justifyContent: 'flex-start', padding: '12px 16px' }}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
        <div style={{ marginTop: 16, padding: '0 8px' }}>
          <div className="input-group">
            <Search size={14} className="input-icon" />
            <input
              className="input"
              placeholder="Search assets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  window.location.href = `/explore?search=${encodeURIComponent(searchQuery)}`;
                  setMobileOpen(false);
                }
              }}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
