'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter, SlidersHorizontal, ChevronDown, Star, Shield, X, LayoutGrid, List } from 'lucide-react';
import { AssetCard } from '@/components/AssetCard';
import { CATEGORIES, SORT_OPTIONS } from '@/lib/constants';
import { Asset, PaginatedResponse } from '@/types';

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [assets, setAssets] = useState<Asset[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [tags, setTags] = useState<{ name: string; slug: string; color: string }[]>([]);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    sort: searchParams.get('sort') || 'newest',
    featured: searchParams.get('featured') === 'true',
    verified: searchParams.get('verified') === 'true',
    selectedTags: [] as string[],
  });

  const [showFilters, setShowFilters] = useState(false);
  const [searchInput, setSearchInput] = useState(filters.search);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const fetchAssets = useCallback(async (currentFilters = filters, currentPage = page) => {
    setLoading(true);
    const params = new URLSearchParams();
    if (currentFilters.category) params.set('category', currentFilters.category);
    if (currentFilters.search) params.set('search', currentFilters.search);
    if (currentFilters.sort) params.set('sort', currentFilters.sort);
    if (currentFilters.featured) params.set('featured', 'true');
    if (currentFilters.verified) params.set('verified', 'true');
    if (currentFilters.selectedTags.length) params.set('tags', currentFilters.selectedTags.join(','));
    params.set('page', String(currentPage));
    params.set('limit', '12');

    try {
      const res = await fetch(`/api/assets?${params}`);
      const data: PaginatedResponse<Asset> = await res.json();
      setAssets(data.data || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 0);
    } catch {
      setAssets([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchAssets();
    fetch('/api/tags').then((r) => r.json()).then((d) => setTags(d.tags || []));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyFilters = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
    fetchAssets(newFilters, 1);
  };

  const handleSearch = () => {
    applyFilters({ ...filters, search: searchInput });
  };

  const clearFilters = () => {
    const cleared = {
      search: '', category: '', sort: 'newest',
      featured: false, verified: false, selectedTags: [],
    };
    setSearchInput('');
    setFilters(cleared);
    setPage(1);
    fetchAssets(cleared, 1);
  };

  const hasActiveFilters = filters.category || filters.search || filters.featured ||
    filters.verified || filters.selectedTags.length > 0;

  return (
    <div style={{ minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
            Explore <span className="gradient-text">AI Assets</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>
            {total > 0 ? `${total.toLocaleString()} assets found` : 'Search and discover community AI assets'}
          </p>
        </div>

        {/* Search Bar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
          <div style={{
            flex: 1,
            minWidth: 240,
            display: 'flex',
            gap: 0,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}>
            <Search size={16} style={{
              margin: 'auto 14px',
              color: 'var(--text-muted)',
              flexShrink: 0,
            }} />
            <input
              className="input"
              style={{ border: 'none', borderRadius: 0, background: 'transparent' }}
              placeholder="Search hooks, MCP servers, steering files..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button
              className="btn btn-primary"
              style={{ borderRadius: 0, flexShrink: 0 }}
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

          <select
            className="input"
            style={{ width: 160 }}
            value={filters.sort}
            onChange={(e) => applyFilters({ ...filters, sort: e.target.value })}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          <button
            className={`btn ${showFilters ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={15} />
            Filters
            {hasActiveFilters && (
              <span className="badge badge-primary" style={{ padding: '1px 6px', fontSize: 10 }}>
                {[filters.category, filters.search, filters.featured, filters.verified, ...filters.selectedTags].filter(Boolean).length}
              </span>
            )}
          </button>

          {hasActiveFilters && (
            <button className="btn btn-ghost" onClick={clearFilters} title="Clear all filters">
              <X size={14} /> Clear
            </button>
          )}

          {/* View Mode Toggle */}
          <div style={{ display: 'flex', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <button
              className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ borderRadius: 0, padding: '0 12px' }}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              <LayoutGrid size={15} />
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`}
              style={{ borderRadius: 0, padding: '0 12px' }}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              <List size={15} />
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 24,
            marginBottom: 24,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 24,
          }}>
            {/* Category Filter */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 10 }}>
                Category
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  className={`tag ${!filters.category ? 'active' : ''}`}
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => applyFilters({ ...filters, category: '' })}
                >
                  All Categories
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`tag ${filters.category === cat.id ? 'active' : ''}`}
                    style={{ justifyContent: 'flex-start' }}
                    onClick={() => applyFilters({ ...filters, category: filters.category === cat.id ? '' : cat.id })}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quality Filters */}
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 10 }}>
                Quality
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  className={`tag ${filters.featured ? 'active' : ''}`}
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => applyFilters({ ...filters, featured: !filters.featured })}
                >
                  <Star size={12} /> Featured
                </button>
                <button
                  className={`tag ${filters.verified ? 'active' : ''}`}
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => applyFilters({ ...filters, verified: !filters.verified })}
                >
                  <Shield size={12} /> Verified
                </button>
              </div>
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: 10 }}>
                  Tags
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {tags.slice(0, 24).map((tag) => (
                    <button
                      key={tag.slug}
                      className={`tag ${filters.selectedTags.includes(tag.name) ? 'active' : ''}`}
                      onClick={() => {
                        const newTags = filters.selectedTags.includes(tag.name)
                          ? filters.selectedTags.filter((t) => t !== tag.name)
                          : [...filters.selectedTags, tag.name];
                        applyFilters({ ...filters, selectedTags: newTags });
                      }}
                    >
                      {tag.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Category Quick Filter Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 32, flexWrap: 'wrap' }}>
          <button
            className={`btn btn-sm ${!filters.category ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => applyFilters({ ...filters, category: '' })}
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`btn btn-sm ${filters.category === cat.id ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => applyFilters({ ...filters, category: filters.category === cat.id ? '' : cat.id })}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>

        {/* Results */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: viewMode === 'list' ? '1fr' : 'repeat(3, 1fr)', gap: 20 }}>
            {Array(9).fill(0).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: viewMode === 'list' ? 82 : 260, borderRadius: 'var(--radius-lg)' }} />
            ))}
          </div>
        ) : assets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <div className="empty-state-title">No assets found</div>
            <div className="empty-state-desc">Try adjusting your filters or search query</div>
            <button className="btn btn-primary" onClick={clearFilters} style={{ marginTop: 20 }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: viewMode === 'list' ? '1fr' : 'repeat(3, 1fr)', gap: 20 }}>
              {assets.map((asset) => (
                <AssetCard key={asset._id} asset={asset} layout={viewMode} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                marginTop: 48,
              }}>
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={page === 1}
                  onClick={() => { setPage(page - 1); fetchAssets(filters, page - 1); }}
                  style={{ opacity: page === 1 ? 0.4 : 1 }}
                >
                  Previous
                </button>

                {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button
                      key={p}
                      className={`btn btn-sm ${page === p ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => { setPage(p); fetchAssets(filters, p); }}
                    >
                      {p}
                    </button>
                  );
                })}

                <button
                  className="btn btn-ghost btn-sm"
                  disabled={page === totalPages}
                  onClick={() => { setPage(page + 1); fetchAssets(filters, page + 1); }}
                  style={{ opacity: page === totalPages ? 0.4 : 1 }}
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

export default function ExplorePage() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Loading...</div>}>
      <ExploreContent />
    </Suspense>
  );
}
