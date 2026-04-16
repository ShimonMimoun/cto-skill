'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BookOpen, Settings, Star, TrendingUp, Grid, Shield, Edit, Trash2 } from 'lucide-react';
import { AssetCard } from '@/components/AssetCard';
import { Asset } from '@/types';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [likedAssets, setLikedAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'my-assets' | 'liked'>('my-assets');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin?callbackUrl=/profile');
    } else if (status === 'authenticated') {
      const fetchProfileData = async () => {
        try {
          const res = await fetch('/api/user/profile');
          if (res.ok) {
            const data = await res.json();
            setAssets(data.assets || []);
            setLikedAssets(data.likedAssets || []);
          }
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };
      fetchProfileData();
    }
  }, [status, router]);

  const handleDelete = async (slug: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      const res = await fetch(`/api/assets/${slug}`, { method: 'DELETE' });
      if (res.ok) {
        setAssets(assets.filter(a => a.slug !== slug));
        toast.success('Asset deleted');
      } else {
        toast.error('Failed to delete asset');
      }
    } catch {
      toast.error('Failed to delete asset');
    }
  };

  if (status === 'loading' || loading) {
    return <div style={{ padding: '100px 0', textAlign: 'center' }}>Loading...</div>;
  }

  if (!session) return null;

  const totalViews = assets.reduce((sum, a) => sum + (a.views || 0), 0);
  const totalLikes = assets.reduce((sum, a) => sum + (a.likes || 0), 0);

  return (
    <div style={{ minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">
        {/* Header section */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: 40,
          marginBottom: 40,
          display: 'flex', gap: 32, alignItems: 'center',
          flexWrap: 'wrap',
          boxShadow: 'var(--shadow-md)',
        }}>
          <div className="avatar avatar-xl" style={{ border: '4px solid var(--bg-primary)' }}>
            {session.user?.image ? (
              <img src={session.user.image} alt={session.user.name || ''} />
            ) : (
              session.user?.name?.charAt(0) || 'U'
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              {session.user?.name}
              {(session.user as any)?.role === 'admin' && (
                <span className="badge badge-primary"><Shield size={12}/> Admin</span>
              )}
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15, marginBottom: 16 }}>
              {session.user?.email}
            </p>
            <div style={{ display: 'flex', gap: 24, padding: '12px 20px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-lg)' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Assets</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{assets.length}</div>
              </div>
              <div style={{ width: 1, background: 'var(--border-subtle)' }} />
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Total Views</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{totalViews.toLocaleString()}</div>
              </div>
              <div style={{ width: 1, background: 'var(--border-subtle)' }} />
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>Total Likes Received</div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{totalLikes.toLocaleString()}</div>
              </div>
            </div>
          </div>
          <div style={{ alignSelf: 'flex-start' }}>
            <Link href="/settings" className="btn btn-ghost btn-sm">
              <Settings size={16} /> Edit Profile
            </Link>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--border-subtle)', marginBottom: 32 }}>
          <button
            onClick={() => setActiveTab('my-assets')}
            style={{
              padding: '12px 0', fontSize: 15, fontWeight: 600,
              color: activeTab === 'my-assets' ? 'var(--text-primary)' : 'var(--text-muted)',
              borderBottom: activeTab === 'my-assets' ? '2px solid var(--accent-primary)' : '2px solid transparent',
              marginBottom: -1, transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', gap: 8,
            }}
          >
            <Grid size={16} /> My Assets ({assets.length})
          </button>
          <button
            onClick={() => setActiveTab('liked')}
            style={{
              padding: '12px 0', fontSize: 15, fontWeight: 600,
              color: activeTab === 'liked' ? 'var(--text-primary)' : 'var(--text-muted)',
              borderBottom: activeTab === 'liked' ? '2px solid var(--accent-primary)' : '2px solid transparent',
              marginBottom: -1, transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', gap: 8,
            }}
          >
            <Star size={16} /> Liked Assets ({likedAssets.length})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'my-assets' && (
          <div>
            {assets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📝</div>
                <div className="empty-state-title">No assets yet</div>
                <div className="empty-state-desc">You haven't published any assets yet.</div>
                <Link href="/submit" className="btn btn-primary" style={{ marginTop: 24 }}>
                  Submit Your First Asset
                </Link>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {assets.map((asset) => (
                  <div key={asset._id} style={{ position: 'relative' }}>
                    <AssetCard asset={asset} />
                    <div style={{
                      position: 'absolute', top: 12, right: 12,
                      display: 'flex', gap: 4, zIndex: 10,
                    }}>
                      <Link href={`/submit?edit=${asset.slug}`} className="btn btn-icon btn-secondary" style={{ padding: 6, background: 'var(--bg-card)' }}>
                        <Edit size={14} />
                      </Link>
                      <button onClick={() => handleDelete(asset.slug)} className="btn btn-icon btn-danger" style={{ padding: 6, background: 'var(--bg-card)', borderColor: 'var(--border-subtle)' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'liked' && (
          <div>
            {likedAssets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">⭐</div>
                <div className="empty-state-title">No liked assets</div>
                <div className="empty-state-desc">You haven't liked any assets yet.</div>
                <Link href="/explore" className="btn btn-primary" style={{ marginTop: 24 }}>
                  Explore Assets
                </Link>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {likedAssets.map((asset) => (
                  <AssetCard key={asset._id} asset={asset} />
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
