'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Anchor, BookOpen, Puzzle, Zap, Bot, FileText, Star, Download, Eye, TrendingUp, Users, Package, Shield } from 'lucide-react';
import { AssetCard } from '@/components/AssetCard';
import { CATEGORIES } from '@/lib/constants';
import { Asset } from '@/types';

interface Stats {
  totalAssets: number;
  totalByCategory: { _id: string; count: number }[];
  topAssets: Asset[];
}

const categoryIcons: Record<string, React.ElementType> = {
  hooks: Anchor,
  steering: BookOpen,
  mcp: Puzzle,
  powers: Zap,
  agents: Bot,
  specs: FileText,
};

export default function HomePage() {
  const [featured, setFeatured] = useState<Asset[]>([]);
  const [trending, setTrending] = useState<Asset[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/assets?featured=true&limit=6').then((r) => r.json()),
      fetch('/api/assets?sort=trending&limit=6').then((r) => r.json()),
      fetch('/api/stats').then((r) => r.json()),
    ]).then(([featuredData, trendingData, statsData]) => {
      setFeatured(featuredData.data || []);
      setTrending(trendingData.data || []);
      setStats(statsData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--gradient-hero)',
      }}>
        {/* grid pattern overlay */}
        <div className="grid-pattern" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />

        {/* Glowing orbs */}
        <div style={{
          position: 'absolute', width: 600, height: 600,
          borderRadius: '50%', top: -200, right: -200,
          background: 'radial-gradient(circle, rgba(162,59,108,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400,
          borderRadius: '50%', bottom: -100, left: -100,
          background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '80px 24px' }}>
          <div style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto' }}>
            <div className="badge badge-primary animate-fade-in" style={{ marginBottom: 24, display: 'inline-flex' }}>
              <Star size={12} />
              Community-Driven AI Engineering
            </div>

            <h1 className="section-title animate-fade-in" style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 900,
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              marginBottom: 24,
              animationDelay: '0.1s',
            }}>
              The Hub for{' '}
              <span className="gradient-text">CTO-Grade</span>
              <br />AI Engineering Assets
            </h1>

            <p className="section-subtitle animate-fade-in" style={{
              fontSize: 18,
              margin: '0 auto 40px',
              animationDelay: '0.2s',
            }}>
              Discover, share, and deploy battle-tested hooks, steering files, MCP servers,
              powers, and agents built by the world&apos;s best AI engineers.
            </p>

            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', animationDelay: '0.3s' }} className="animate-fade-in">
              <Link href="/explore" className="btn btn-primary btn-lg">
                Explore Assets <ArrowRight size={18} />
              </Link>
              <Link href="/submit" className="btn btn-ghost btn-lg">
                Submit Your Asset
              </Link>
            </div>

            {/* Stats Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 1,
              marginTop: 64,
              background: 'var(--border-subtle)',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
            }}>
              {[
                { icon: Package, value: stats?.totalAssets || '0', label: 'Total Assets' },
                { icon: Users, value: '2.4k+', label: 'Contributors' },
                { icon: Download, value: '48k+', label: 'Downloads' },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} style={{
                  padding: '28px 24px',
                  background: 'rgba(10,10,15,0.8)',
                  textAlign: 'center',
                  backdropFilter: 'blur(20px)',
                }}>
                  <Icon size={20} style={{ color: 'var(--accent-primary)', margin: '0 auto 8px' }} />
                  <div className="stat-number" style={{ fontSize: 32 }}>{value}</div>
                  <div className="stat-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 className="section-title" style={{ marginBottom: 12 }}>
              Everything You Need to Ship <span className="gradient-text">Faster</span>
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              Six categories of production-ready AI assets crafted by engineers at top companies.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}>
            {CATEGORIES.map((cat) => {
              const Icon = categoryIcons[cat.id];
              const catCount = stats?.totalByCategory?.find((c) => c._id === cat.id)?.count || 0;
              return (
                <Link key={cat.id} href={`/${cat.id}`} style={{ display: 'block' }}>
                  <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                      <div style={{
                        width: 52, height: 52, borderRadius: 14,
                        background: `linear-gradient(135deg, ${cat.color}25, ${cat.color}10)`,
                        border: `1px solid ${cat.color}30`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 24, flexShrink: 0,
                      }}>
                        {cat.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                          <h3 style={{ fontSize: 16, fontWeight: 700 }}>{cat.label}</h3>
                          {catCount > 0 && (
                            <span className="badge" style={{
                              background: `${cat.color}20`,
                              color: cat.color,
                              border: `1px solid ${cat.color}30`,
                              fontSize: 11,
                            }}>
                              {catCount}
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {cat.description}
                        </p>
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginTop: 16,
                      fontSize: 13,
                      color: cat.color,
                      fontWeight: 600,
                    }}>
                      Explore {cat.label} <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED ASSETS */}
      {(loading || featured.length > 0) && (
        <section style={{ padding: '80px 0' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <Star size={20} style={{ color: 'var(--accent-warning)' }} />
                  <h2 className="section-title" style={{ fontSize: 28 }}>Featured Assets</h2>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                  Hand-picked by our community moderators
                </p>
              </div>
              <Link href="/explore?featured=true" className="btn btn-ghost btn-sm">
                View All <ArrowRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 240, borderRadius: 'var(--radius-lg)' }} />
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {featured.map((asset) => (
                  <AssetCard key={asset._id} asset={asset} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* TRENDING */}
      {(loading || trending.length > 0) && (
        <section style={{ padding: '80px 0', background: 'var(--bg-secondary)' }}>
          <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 40 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <TrendingUp size={20} style={{ color: 'var(--accent-primary)' }} />
                  <h2 className="section-title" style={{ fontSize: 28 }}>Trending Now</h2>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                  Most viewed assets in the last 7 days
                </p>
              </div>
              <Link href="/explore?sort=trending" className="btn btn-ghost btn-sm">
                View All <ArrowRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {Array(6).fill(0).map((_, i) => (
                  <div key={i} className="skeleton" style={{ height: 240, borderRadius: 'var(--radius-lg)' }} />
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {trending.map((asset) => (
                  <AssetCard key={asset._id} asset={asset} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(162,59,108,0.15) 0%, rgba(139,92,246,0.1) 50%, rgba(6,182,212,0.1) 100%)',
            border: '1px solid rgba(162,59,108,0.3)',
            borderRadius: 'var(--radius-xl)',
            padding: '80px 48px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%236366f1\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            }} />
            <Shield size={48} style={{ color: 'var(--accent-primary)', margin: '0 auto 24px' }} />
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Share Your Battle-Tested Assets
            </h2>
            <p className="section-subtitle" style={{ margin: '0 auto 40px', fontSize: 17 }}>
              Contribute to the community and help thousands of engineers build better AI systems.
              Your next hook or steering file could be someoneʼs superpower.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/submit" className="btn btn-primary btn-lg">
                Submit an Asset <ArrowRight size={18} />
              </Link>
              <Link href="/docs" className="btn btn-ghost btn-lg">
                Read the Docs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          section > .container > div[style*="grid-template-columns: repeat(3"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          section > .container > div[style*="grid-template-columns: repeat"] {
            grid-template-columns: 1fr !important;
          }
          section[style*="3, 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
