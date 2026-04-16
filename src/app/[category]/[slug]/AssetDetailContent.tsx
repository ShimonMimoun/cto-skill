'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import {
  Heart, Copy, Eye, Star, Shield, Github, ExternalLink, Check,
  Download, MessageCircle, Tag, Calendar, Code, BookOpen, ChevronRight, Send
} from 'lucide-react';
import { Asset, Comment } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  slug: string;
}

export default function AssetDetailContent({ slug }: Props) {
  const { data: session } = useSession();
  const [asset, setAsset] = useState<Asset | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'content' | 'readme' | 'comments'>('content');
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [copies, setCopies] = useState(0);
  const [copied, setCopied] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  useEffect(() => {
    fetch(`/api/assets/${slug}`)
      .then((r) => r.json())
      .then(({ asset: a, comments: c }) => {
        setAsset(a);
        setComments(c || []);
        setLikes(a?.likes || 0);
        setCopies(a?.copies || 0);
        const userId = (session?.user as { id?: string })?.id;
        setLiked(userId ? (a?.likedBy || []).includes(userId) : false);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [slug, session]);

  if (loading) return (
    <div style={{ padding: '80px 0' }}>
      <div className="container">
        <div className="skeleton" style={{ height: 320, borderRadius: 'var(--radius-xl)' }} />
      </div>
    </div>
  );

  if (!asset) return (
    <div className="empty-state" style={{ padding: '120px 0' }}>
      <div className="empty-state-icon">🔍</div>
      <div className="empty-state-title">Asset not found</div>
      <Link href="/explore" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
        Browse Assets
      </Link>
    </div>
  );

  const cat = CATEGORIES.find((c) => c.id === asset.category);
  const author = typeof asset.author === 'object' ? asset.author : null;
  const tags = (asset.tags || []) as { name: string; color: string; slug: string }[];

  const handleLike = async () => {
    if (!session) { toast.error('Sign in to like'); return; }
    const res = await fetch(`/api/assets/${slug}/like`, { method: 'POST' });
    const data = await res.json();
    setLiked(data.liked);
    setLikes((prev) => prev + (data.liked ? 1 : -1));
    toast.success(data.liked ? 'Liked!' : 'Unliked');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(asset.content);
      await fetch(`/api/assets/${slug}/copy`, { method: 'POST' });
      setCopied(true);
      setCopies((prev) => prev + 1);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Failed to copy');
    }
  };

  const handleDownload = () => {
    const ext = asset.language === 'TypeScript' ? 'ts' : asset.language === 'Python' ? 'py' : 'txt';
    const blob = new Blob([asset.content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${asset.slug}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Downloading...');
  };

  const handleComment = async () => {
    if (!session) { toast.error('Sign in to comment'); return; }
    if (!commentText.trim()) return;
    setSubmittingComment(true);
    try {
      const res = await fetch(`/api/assets/${slug}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: commentText }),
      });
      const newComment = await res.json();
      setComments((prev) => [newComment, ...prev]);
      setCommentText('');
      toast.success('Comment posted!');
    } catch {
      toast.error('Failed to post comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '0 0 80px' }}>
      {/* Breadcrumb */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '14px 0',
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)' }}>
            <Link href="/" style={{ color: 'var(--text-muted)' }}>Home</Link>
            <ChevronRight size={12} />
            <Link href={`/${asset.category}`} style={{ color: 'var(--text-muted)' }}>
              {cat?.label}
            </Link>
            <ChevronRight size={12} />
            <span style={{ color: 'var(--text-secondary)' }}>{asset.title}</span>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 40 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 32 }}>
          {/* Main Content */}
          <div>
            {/* Title Block */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <span style={{
                  background: `${cat?.color}20`,
                  color: cat?.color,
                  border: `1px solid ${cat?.color}30`,
                  borderRadius: 'var(--radius-full)',
                  padding: '4px 12px',
                  fontSize: 12, fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                }}>
                  {cat?.icon} {cat?.label}
                </span>
                {asset.verified && (
                  <span className="badge badge-success">
                    <Shield size={11} /> Verified
                  </span>
                )}
                {asset.featured && (
                  <span className="badge badge-warning">
                    <Star size={11} /> Featured
                  </span>
                )}
                {asset.version && (
                  <span className="badge badge-primary">v{asset.version}</span>
                )}
              </div>

              <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.03em', marginBottom: 16 }}>
                {asset.title}
              </h1>

              <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 20 }}>
                {asset.description}
              </p>

              {/* Tags */}
              {tags.length > 0 && (
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 24 }}>
                  {tags.map((tag, i) => (
                    <Link key={i} href={`/explore?tags=${tag.name}`}>
                      <span className="tag">{tag.name}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" onClick={handleCopy}>
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
                <button className="btn btn-secondary" onClick={handleDownload}>
                  <Download size={16} /> Download
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={handleLike}
                  style={{ color: liked ? '#ef4444' : undefined }}
                >
                  <Heart size={16} style={{ fill: liked ? '#ef4444' : 'none' }} />
                  {likes.toLocaleString()} Likes
                </button>
                {asset.githubUrl && (
                  <a href={asset.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <Github size={16} /> GitHub
                  </a>
                )}
                {asset.demoUrl && (
                  <a href={asset.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    <ExternalLink size={16} /> Demo
                  </a>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 24, borderBottom: '1px solid var(--border-subtle)', paddingBottom: 0 }}>
              {[
                { id: 'content', label: 'Code', icon: Code },
                { id: 'readme', label: 'README', icon: BookOpen },
                { id: 'comments', label: `Comments (${comments.length})`, icon: MessageCircle },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id as typeof activeTab)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '10px 16px',
                    borderRadius: '8px 8px 0 0',
                    fontSize: 14, fontWeight: 500,
                    color: activeTab === id ? 'var(--text-primary)' : 'var(--text-muted)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    borderBottom: activeTab === id ? '2px solid var(--accent-primary)' : '2px solid transparent',
                    marginBottom: -1,
                    transition: 'all var(--transition-fast)',
                  }}
                >
                  <Icon size={14} />
                  {label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'content' && (
              <div style={{ position: 'relative' }}>
                {asset.language && (
                  <div style={{
                    position: 'absolute', top: 12, left: 16, zIndex: 1,
                    background: 'rgba(162,59,108,0.2)',
                    border: '1px solid rgba(162,59,108,0.3)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '3px 10px', fontSize: 11, fontWeight: 600, color: '#a5b4fc',
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                  }}>
                    {asset.language}
                  </div>
                )}
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={handleCopy}
                  style={{ position: 'absolute', top: 10, right: 12, zIndex: 1 }}
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <div className="code-block" style={{ paddingTop: 48 }}>
                  <pre><code>{asset.content}</code></pre>
                </div>
              </div>
            )}

            {activeTab === 'readme' && (
              <div>
                {asset.readme ? (
                  <div className="card prose" dangerouslySetInnerHTML={{ __html: asset.readme }} />
                ) : (
                  <div className="empty-state" style={{ padding: '60px 0' }}>
                    <div className="empty-state-icon">📖</div>
                    <div className="empty-state-title">No README yet</div>
                    <div className="empty-state-desc">The author hasn&apos;t added documentation yet</div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'comments' && (
              <div>
                {/* Comment Input */}
                {session ? (
                  <div style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 20,
                    marginBottom: 24,
                  }}>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <div className="avatar avatar-sm">
                        {session.user?.image ? (
                          <img src={session.user.image} alt={session.user.name || 'User'} />
                        ) : (
                          session.user?.name?.charAt(0) || 'U'
                        )}
                      </div>
                      <div style={{ flex: 1 }}>
                        <textarea
                          className="input"
                          placeholder="Share your thoughts or questions..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          style={{ minHeight: 80, marginBottom: 12 }}
                        />
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={handleComment}
                          disabled={submittingComment || !commentText.trim()}
                        >
                          <Send size={13} />
                          {submittingComment ? 'Posting...' : 'Post Comment'}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 20,
                    textAlign: 'center',
                    marginBottom: 24,
                  }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>
                      Sign in to join the conversation
                    </p>
                    <Link href="/auth/signin" className="btn btn-primary btn-sm" style={{ display: 'inline-flex' }}>
                      Sign In
                    </Link>
                  </div>
                )}

                {/* Comments List */}
                {comments.length === 0 ? (
                  <div className="empty-state" style={{ padding: '40px 0' }}>
                    <div className="empty-state-icon">💬</div>
                    <div className="empty-state-title">No comments yet</div>
                    <div className="empty-state-desc">Be the first to share your thoughts!</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {comments.map((comment) => {
                      const cAuthor = typeof comment.author === 'object' ? comment.author : null;
                      return (
                        <div key={comment._id} style={{
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-lg)',
                          padding: 20,
                        }}>
                          <div style={{ display: 'flex', gap: 12 }}>
                            <div className="avatar avatar-sm">
                              {cAuthor?.image ? (
                                <img src={cAuthor.image} alt={cAuthor.name} />
                              ) : (
                                cAuthor?.name?.charAt(0) || 'U'
                              )}
                            </div>
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                <span style={{ fontSize: 13, fontWeight: 600 }}>
                                  {cAuthor?.name || 'Anonymous'}
                                </span>
                                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                  {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                                </span>
                              </div>
                              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                {comment.content}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Author Card */}
            <div className="card">
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Author
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="avatar avatar-lg">
                  {author?.image ? (
                    <img src={author.image} alt={author.name} />
                  ) : (
                    author?.name?.charAt(0) || 'U'
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: 700, marginBottom: 3 }}>{author?.name || 'Anonymous'}</div>
                  {author?.github && (
                    <a
                      href={`https://github.com/${author.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: 13, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}
                    >
                      <Github size={12} /> @{author.github}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="card">
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Stats
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { icon: Eye, label: 'Views', value: (asset.views || 0).toLocaleString() },
                  { icon: Heart, label: 'Likes', value: likes.toLocaleString() },
                  { icon: Copy, label: 'Copies', value: copies.toLocaleString() },
                  { icon: Download, label: 'Downloads', value: (asset.downloads || 0).toLocaleString() },
                  { icon: MessageCircle, label: 'Comments', value: comments.length.toString() },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '8px 0', borderBottom: '1px solid var(--border-subtle)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                      <Icon size={14} style={{ color: 'var(--text-muted)' }} />
                      {label}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Meta Card */}
            <div className="card">
              <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
                Details
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {asset.language && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Code size={13} style={{ color: 'var(--text-muted)' }} />
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{asset.language}</span>
                  </div>
                )}
                {asset.version && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Tag size={13} style={{ color: 'var(--text-muted)' }} />
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>v{asset.version}</span>
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Calendar size={13} style={{ color: 'var(--text-muted)' }} />
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {formatDistanceToNow(new Date(asset.createdAt), { addSuffix: true })}
                  </span>
                </div>
              </div>
            </div>

            {/* Requirements */}
            {asset.requirements && asset.requirements.length > 0 && (
              <div className="card">
                <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                  Requirements
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {asset.requirements.map((req, i) => (
                    <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', display: 'flex', gap: 6 }}>
                      <span style={{ color: 'var(--accent-success)' }}>•</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tags */}
            {tags.length > 0 && (
              <div className="card">
                <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                  Tags
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {tags.map((tag, i) => (
                    <Link key={i} href={`/explore?tags=${tag.name}`}>
                      <span className="tag" style={{ fontSize: 12 }}>{tag.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .container > div[style*="gridTemplateColumns: '1fr 320px'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
