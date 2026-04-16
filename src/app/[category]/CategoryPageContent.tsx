'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, X, ArrowRight } from 'lucide-react';
import { AssetCard } from '@/components/AssetCard';
import { CATEGORIES, SORT_OPTIONS } from '@/lib/constants';
import { Asset } from '@/types';

interface Props {
  category: string;
}

export default function CategoryPageContent({ category }: Props) {
  const cat = CATEGORIES.find((c) => c.id === category)!;
  const [assets, setAssets] = useState<Asset[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [sort, setSort] = useState('newest');

  const fetchAssets = useCallback(async (s = search, so = sort, p = page) => {
    setLoading(true);
    const params = new URLSearchParams({ category, sort: so, page: String(p), limit: '12' });
    if (s) params.set('search', s);
    try {
      const res = await fetch(`/api/assets?${params}`);
      const data = await res.json();
      setAssets(data.data || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 0);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort, page]);

  useEffect(() => { fetchAssets(); }, []);

  const handleSearch = () => {
    setSearch(searchInput);
    setPage(1);
    fetchAssets(searchInput, sort, 1);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Banner */}
      <div style={{
        padding: '60px 0 40px',
        background: `linear-gradient(135deg, ${cat.color}10 0%, var(--bg-secondary) 100%)`,
        borderBottom: '1px solid var(--border-subtle)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 400, height: 400, borderRadius: '50%',
          background: `radial-gradient(circle, ${cat.color}20 0%, transparent 70%)`,
        }} />
        <div className="container" style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Link href="/explore" style={{ color: 'var(--text-muted)', fontSize: 13 }}>Explore</Link>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{cat.label}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 16 }}>
            <div style={{
              width: 72, height: 72, borderRadius: 20,
              background: `linear-gradient(135deg, ${cat.color}30, ${cat.color}10)`,
              border: `1px solid ${cat.color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 36,
            }}>
              {cat.icon}
            </div>
            <div>
              <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 8 }}>
                {cat.label}
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>{cat.description}</p>
            </div>
          </div>

          {total > 0 && (
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: `${cat.color}15`,
              border: `1px solid ${cat.color}30`,
              borderRadius: 'var(--radius-full)',
              padding: '6px 14px',
              fontSize: 13, fontWeight: 600,
              color: cat.color,
            }}>
              {total.toLocaleString()} {cat.label}
            </div>
          )}
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Controls */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
          <div style={{
            flex: 1, minWidth: 240,
            display: 'flex', gap: 0,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}>
            <Search size={16} style={{ margin: 'auto 14px', color: 'var(--text-muted)', flexShrink: 0 }} />
            <input
              className="input"
              style={{ border: 'none', borderRadius: 0, background: 'transparent' }}
              placeholder={`Search ${cat.label.toLowerCase()}...`}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary" style={{ borderRadius: 0 }} onClick={handleSearch}>
              Search
            </button>
          </div>

          <select
            className="input"
            style={{ width: 160 }}
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
              fetchAssets(search, e.target.value, 1);
            }}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <Link href="/submit" className="btn btn-primary">
            + Submit {cat.label.slice(0, -1)}
          </Link>
        </div>

        {/* Results */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {Array(9).fill(0).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: 260, borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : assets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">{cat.icon}</div>
            <div className="empty-state-title">No {cat.label} found</div>
            <div className="empty-state-desc">
              {search ? 'Try a different search term' : `Be the first to submit a ${cat.label.slice(0, -1)}!`}
            </div>
            <Link href="/submit" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
              Submit the first one <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
              {assets.map((asset) => (
                <AssetCard key={asset._id} asset={asset} />
              ))}
            </div>

            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 48 }}>
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={page === 1}
                  onClick={() => { setPage(page - 1); fetchAssets(search, sort, page - 1); }}
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`btn btn-sm ${page === i + 1 ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => { setPage(i + 1); fetchAssets(search, sort, i + 1); }}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={page === totalPages}
                  onClick={() => { setPage(page + 1); fetchAssets(search, sort, page + 1); }}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          [style*="repeat(3, 1fr)"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          [style*="repeat(3, 1fr)"], [style*="repeat(2, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
