'use client';

import Link from 'next/link';
import { Github, Twitter, Globe } from 'lucide-react';

const footerLinks = {
  'Explore': [
    { href: '/hooks', label: 'Hooks' },
    { href: '/steering', label: 'Steering Files' },
    { href: '/mcp', label: 'MCP Servers' },
    { href: '/powers', label: 'Powers' },
    { href: '/agents', label: 'Agents' },
    { href: '/specs', label: 'Specs' },
  ],
  'Community': [
    { href: '/explore', label: 'Browse All' },
    { href: '/submit', label: 'Submit Asset' },
    { href: '/leaderboard', label: 'Leaderboard' },
  ],
  'Platform': [
    { href: '/about', label: 'About' },
    { href: '/docs', label: 'Documentation' },
    { href: '/changelog', label: 'Changelog' },
  ],
};

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border-subtle)',
      background: 'var(--bg-secondary)',
      padding: '64px 0 32px',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'var(--gradient-primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
              }}>🏗️</div>
              <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.03em' }} className="gradient-text">
                CTO Hub
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7, maxWidth: 300 }}>
              The community hub for CTO-grade AI engineering assets. Discover, share, and deploy
              battle-tested hooks, steering files, MCP servers, and more.
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
              {[
                { icon: Github, href: 'https://github.com', label: 'GitHub' },
                { icon: Twitter, href: 'https://x.com', label: 'Twitter' },
                { icon: Globe, href: '/', label: 'Website' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-icon btn-ghost btn-sm"
                  title={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 style={{
                fontSize: 12, fontWeight: 700, color: 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16,
              }}>
                {section}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      style={{
                        fontSize: 14, color: 'var(--text-secondary)',
                        transition: 'color var(--transition-fast)',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                      onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} CTO Hub. Built by engineers, for engineers.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy', 'Terms', 'Contact'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                style={{ fontSize: 13, color: 'var(--text-muted)' }}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  );
}
