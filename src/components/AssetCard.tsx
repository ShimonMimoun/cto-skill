'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Heart, Copy, Eye, Star, Shield, ExternalLink } from 'lucide-react';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { Asset } from '@/types';
import { CATEGORIES } from '@/lib/constants';

interface AssetCardProps {
  asset: Asset;
  compact?: boolean;
  layout?: 'grid' | 'list';
}

export function AssetCard({ asset, compact = false, layout = 'grid' }: AssetCardProps) {
  const { data: session } = useSession();
  const [likes, setLikes] = useState(asset.likes || 0);
  const [copies, setCopies] = useState(asset.copies || 0);
  const [liked, setLiked] = useState(
    session ? asset.likedBy?.includes((session.user as { id?: string }).id || '') : false
  );
  const [copying, setCopying] = useState(false);

  const category = CATEGORIES.find((c) => c.id === asset.category);
  const author = typeof asset.author === 'object' ? asset.author : null;

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!session) {
      toast.error('Sign in to like assets');
      return;
    }
    try {
      const res = await fetch(`/api/assets/${asset.slug}/like`, { method: 'POST' });
      const data = await res.json();
      setLiked(data.liked);
      setLikes((prev) => prev + (data.liked ? 1 : -1));
    } catch {
      toast.error('Failed to like asset');
    }
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    setCopying(true);
    try {
      await navigator.clipboard.writeText(asset.content);
      await fetch(`/api/assets/${asset.slug}/copy`, { method: 'POST' });
      setCopies((prev) => prev + 1);
      toast.success('Copied to clipboard!');
    } catch {
      toast.error('Failed to copy');
    } finally {
      setTimeout(() => setCopying(false), 1500);
    }
  };

  if (layout === 'list') {
    return (
      <Link href={`/${asset.category}/${asset.slug}`} style={{ display: 'block' }}>
        <div
          className="card"
          style={{
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 20,
            padding: '16px 20px',
          }}
        >
          {/* Icon */}
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: `linear-gradient(135deg, ${category?.color || '#a23b6c'}25, ${category?.color || '#a23b6c'}10)`,
            border: `1px solid ${category?.color || '#a23b6c'}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0,
          }}>
            {category?.icon || '📦'}
          </div>

          {/* Info */}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {asset.title}
              </h3>
              {asset.verified && <Shield size={14} style={{ color: 'var(--accent-success)', flexShrink: 0 }} />}
              {asset.featured && <Star size={14} style={{ color: 'var(--accent-warning)', flexShrink: 0 }} />}
              {!compact && (
                <span className="badge" style={{ fontSize: 10, background: `${category?.color || '#a23b6c'}15`, color: category?.color || '#a23b6c', border: `1px solid ${category?.color || '#a23b6c'}30`}}>
                  {category?.label}
                </span>
              )}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {asset.description}
            </p>
          </div>

          {/* Tags & Footer items container */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div className="avatar avatar-sm">
                {author?.image ? <img src={author.image} alt={author.name} /> : author?.name?.charAt(0) || 'U'}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {author?.name || 'Anonymous'}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)' }}>
                <Eye size={14} /> <span style={{ fontSize: 12 }}>{(asset.views || 0).toLocaleString()}</span>
              </div>
              <button
                onClick={(e) => { e.preventDefault(); handleCopy(e); }}
                style={{ display: 'flex', alignItems: 'center', gap: 4, color: copying ? 'var(--accent-success)' : 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                <Copy size={14} /> <span style={{ fontSize: 12 }}>{copies.toLocaleString()}</span>
              </button>
              <button
                onClick={(e) => { e.preventDefault(); handleLike(e); }}
                style={{ display: 'flex', alignItems: 'center', gap: 4, color: liked ? '#ef4444' : 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                <Heart size={14} style={{ fill: liked ? '#ef4444' : 'none' }} />
                <span style={{ fontSize: 12 }}>{likes.toLocaleString()}</span>
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/${asset.category}/${asset.slug}`} style={{ display: 'block' }}>
      <div
        className="card"
        style={{
          cursor: 'pointer',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: compact ? 12 : 16,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${category?.color || '#a23b6c'}25, ${category?.color || '#a23b6c'}10)`,
            border: `1px solid ${category?.color || '#a23b6c'}30`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            flexShrink: 0,
          }}>
            {category?.icon || '📦'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <h3 style={{
                fontSize: compact ? 14 : 15,
                fontWeight: 700,
                color: 'var(--text-primary)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                {asset.title}
              </h3>
              {asset.verified && (
                <span title="Verified" style={{ display: 'flex', alignItems: 'center' }}>
                  <Shield size={13} style={{ color: 'var(--accent-success)', flexShrink: 0 }} />
                </span>
              )}
              {asset.featured && (
                <span title="Featured" style={{ display: 'flex', alignItems: 'center' }}>
                  <Star size={13} style={{ color: 'var(--accent-warning)', flexShrink: 0 }} />
                </span>
              )}
            </div>
            {!compact && (
              <span style={{
                fontSize: 11,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: category?.color || 'var(--text-accent)',
              }}>
                {category?.label}
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 13,
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: compact ? 2 : 3,
          WebkitBoxOrient: 'vertical' as const,
          overflow: 'hidden',
          flex: 1,
        }}>
          {asset.description}
        </p>

        {/* Tags */}
        {!compact && Array.isArray(asset.tags) && asset.tags.length > 0 && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(asset.tags as { name: string; color: string }[]).slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="tag"
                style={{ fontSize: 11 }}
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/explore?tags=${typeof tag === 'object' ? tag.name : tag}`;
                }}
              >
                {typeof tag === 'object' ? tag.name : tag}
              </span>
            ))}
            {asset.tags.length > 3 && (
              <span className="badge" style={{ fontSize: 11 }}>+{asset.tags.length - 3}</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 12,
          borderTop: '1px solid var(--border-subtle)',
        }}>
          {/* Author */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div className="avatar avatar-sm">
              {author?.image ? (
                <img src={author.image} alt={author.name} />
              ) : (
                author?.name?.charAt(0) || 'U'
              )}
            </div>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              {author?.name || 'Anonymous'}
            </span>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Eye size={13} style={{ color: 'var(--text-muted)' }} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {(asset.views || 0).toLocaleString()}
              </span>
            </div>

            <button
              onClick={handleCopy}
              title="Copy to clipboard"
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                color: copying ? 'var(--accent-success)' : 'var(--text-muted)',
                transition: 'color var(--transition-fast)',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              <Copy size={13} />
              <span style={{ fontSize: 12 }}>{copies.toLocaleString()}</span>
            </button>

            <button
              onClick={handleLike}
              title={liked ? 'Unlike' : 'Like'}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                color: liked ? '#ef4444' : 'var(--text-muted)',
                transition: 'all var(--transition-fast)',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
              }}
            >
              <Heart size={13} style={{ fill: liked ? '#ef4444' : 'none' }} />
              <span style={{ fontSize: 12 }}>{likes.toLocaleString()}</span>
            </button>

            {asset.githubUrl && (
              <a
                href={asset.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="View on GitHub"
                style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}
              >
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
