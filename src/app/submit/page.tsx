'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '@/lib/constants';

export default function SubmitPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [autofilling, setAutofilling] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'hooks',
    repositoryProvider: 'github',
    githubUrl: '',
    filePath: '',
    description: '',
    content: '',
  });

  if (status === 'loading') {
    return <div style={{ padding: '100px 0', textAlign: 'center' }}>Loading...</div>;
  }

  if (status === 'unauthenticated') {
    router.push('/auth/signin?callbackUrl=/submit');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchRepoContent = async (provider: string, url: string, path: string) => {
    let rawUrl = url.trim();
    const pathLine = path.trim().replace(/^\/+/, '');

    if (provider === 'github') {
      if (rawUrl.startsWith('https://github.com/')) {
        const parts = rawUrl.replace('https://github.com/', '').split('/');
        const owner = parts[0];
        const repo = parts[1];
        if (owner && repo) {
          rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/${pathLine}`;
        }
      }
      let res = await fetch(rawUrl);
      if (!res.ok && rawUrl.includes('/main/')) {
        res = await fetch(rawUrl.replace('/main/', '/master/'));
      }
      if (!res.ok) throw new Error('Could not fetch file from GitHub');
      return await res.text();
    } else {
      // Bitbucket Server Data Center URL format:
      // https://<server>/projects/<PROJECT_KEY>/repos/<repo_slug> -> /raw/<path>?at=refs%2Fheads%2Fmain
      let res = null;
      try {
        const baseUrl = rawUrl.replace(/\/$/, '').replace(/\/browse$/, '');
        const fetchUrlMain = `${baseUrl}/raw/${pathLine}?at=refs%2Fheads%2Fmain`;
        const fetchUrlMaster = `${baseUrl}/raw/${pathLine}?at=refs%2Fheads%2Fmaster`;

        res = await fetch(fetchUrlMain);
        if (!res.ok) res = await fetch(fetchUrlMaster);
      } catch (e) {
        throw new Error('Invalid Bitbucket Server URL');
      }
      if (!res?.ok) throw new Error('Could not fetch file from Bitbucket Server');
      return await res.text();
    }
  };

  const handleAutofill = async () => {
    if (!formData.githubUrl || !formData.filePath) {
      toast.error('Please enter Repository URL and File Path first');
      return;
    }
    setAutofilling(true);
    toast.loading('Fetching file from repository...', { id: 'autofill' });
    try {
      const text = await fetchRepoContent(formData.repositoryProvider, formData.githubUrl, formData.filePath);

      let newDesc = formData.description;
      if (!newDesc && text) {
        const lines = text.split('\\n');
        const firstPara = lines.find(line => line.trim().length > 0 && !line.startsWith('#') && !line.startsWith('!'));
        if (firstPara) {
          newDesc = firstPara.substring(0, 150) + (firstPara.length > 150 ? '...' : '');
        }
      }

      setFormData((prev) => ({
        ...prev,
        description: newDesc || 'Auto-filled from repository.',
        content: text
      }));
      toast.success('Auto-filled successfully!', { id: 'autofill' });
    } catch (err: any) {
      toast.error(err.message || 'Failed to auto-fill', { id: 'autofill' });
    } finally {
      setAutofilling(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.category || !formData.githubUrl || !formData.filePath) {
      toast.error('Please fill all required fields');
      return;
    }
    try {
      setLoading(true);

      toast.loading('Verifying file on repository...', { id: 'submit' });
      const finalContent = await fetchRepoContent(formData.repositoryProvider, formData.githubUrl, formData.filePath);
      toast.dismiss('submit');

      const authorId = (session?.user as any)?.id;
      const payload = {
        title: formData.title,
        description: formData.description,
        category: formData.category,
        githubUrl: formData.githubUrl,
        content: finalContent,
        language: 'Markdown',
        version: '1.0.0',
        slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        author: authorId,
        tags: [],
        status: 'published',
      };

      const res = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create resource');

      toast.success('Resource published successfully!');
      router.push(`/${formData.category}/${payload.slug}`);
    } catch (error: any) {
      console.error(error);
      toast.dismiss('submit');
      toast.error(error.message || 'Failed to submit resource');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{
        width: '100%', maxWidth: 640,
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-primary)',
        padding: '32px 40px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12, color: 'var(--text-primary)' }}>
          Share a New Resource
        </h1>
        <p style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text-muted)', marginBottom: 32 }}>
          Your resource must be hosted in a public repository. The repository owner will be credited as the author.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Resource Name */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Resource Name <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              name="title"
              className="input"
              placeholder="e.g. S3 Replication Optimizer"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          {/* Resource Type */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Resource Type
            </label>
            <select
              name="category"
              className="input"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>

          {/* Git Provider */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Git Provider
            </label>
            <select
              name="repositoryProvider"
              className="input"
              value={formData.repositoryProvider}
              onChange={handleChange}
            >
              <option value="github">GitHub</option>
              <option value="bitbucket">Bitbucket Server (Data Center)</option>
            </select>
          </div>

          {/* Repo URL */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              Repository URL <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              name="githubUrl"
              className="input"
              placeholder={formData.repositoryProvider === 'github' ? "https://github.com/user/repo" : "https://bitbucket.domain.com/projects/KEY/repos/name"}
              value={formData.githubUrl}
              onChange={handleChange}
            />
          </div>

          {/* File Path */}
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8, color: 'var(--text-secondary)' }}>
              File Path in Repository <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              name="filePath"
              className="input"
              placeholder=".kiro/steering/my-steering.md"
              value={formData.filePath}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Description <span style={{ fontWeight: 400, opacity: 0.7 }}>(optional)</span>
              </label>
              <button
                onClick={handleAutofill}
                disabled={autofilling}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text-muted)', fontSize: 12,
                  transition: 'color 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <RefreshCw size={12} className={autofilling ? 'spin' : ''} />
                Auto-fill from file
              </button>
            </div>
            <textarea
              name="description"
              className="input"
              placeholder="What does this resource do?"
              value={formData.description}
              onChange={handleChange}
              style={{ minHeight: 90, resize: 'vertical' }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 32 }}>
          <button
            className="btn btn-ghost"
            onClick={() => router.back()}
            disabled={loading}
          >
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={loading || !formData.title || !formData.githubUrl || !formData.filePath}
          >
            {loading ? 'Submitting...' : 'Submit Resource'}
          </button>
        </div>
      </div>
      <style>{`
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
