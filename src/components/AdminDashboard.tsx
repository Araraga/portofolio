'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ExternalLink,
  Layers,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Upload,
  User,
  Wrench,
} from 'lucide-react';
import type { SiteContent } from '@/lib/contentStore';
import type { ProjectCategory, ProjectItem } from '@/data/projects';

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialContent: SiteContent | null;
}

type AdminTab = 'home' | 'projects' | 'stack' | 'about';

const CATEGORIES: ProjectCategory[] = ['IoT & Hardware', 'Full-Stack', 'UI/UX Design'];
const STATUSES: ProjectItem['status'][] = ['Deployed', 'Field-Tested', 'Production', 'Awarded', 'Concept'];

function createBlankProject(): ProjectItem {
  const id = Date.now().toString(36);
  return {
    slug: `new-project-${id}`,
    title: 'New Project',
    shortTitle: 'New Project',
    subtitle: 'Short subtitle describing the project',
    year: '2026',
    role: 'Lead Engineer & Designer',
    organization: 'Independent',
    period: '2026',
    status: 'Deployed',
    category: 'Full-Stack',
    featured: false,
    has3DModel: null,
    coverImage: '/images/projects/bily/cover.svg',
    accentColor: '#d42b1c',
    summary: 'Concise summary of what this project solves and delivers.',
    links: [],
    stack: ['Next.js', 'TypeScript'],
    metrics: [{ value: '100%', label: 'Key Impact Metric' }],
    background: {
      headline: 'Problem headline',
      narrative: 'Background narrative explaining the problem context.',
      contextPoints: ['Key context observation'],
    },
    brainstorm: {
      empathy: { mindset: 'User mindset quote', painPoints: ['Key user pain point'] },
      journey: { flow: 'Step 1 -> Step 2 -> Step 3', bottlenecks: ['Key bottleneck solved'] },
      principles: [{ title: 'Core Principle', desc: 'How this principle guides the solution.' }],
    },
    architecture: {
      headline: 'Architecture overview',
      description: 'How hardware, backend, and frontend work together.',
      steps: [{ step: '01', title: 'Core Layer', detail: 'Implementation detail' }],
    },
    gallery: [],
    outcome: {
      delivered: ['Shipped v1'],
      remains: ['Next iteration goal'],
    },
  };
}

export function AdminDashboard({
  initialAuthenticated,
  initialContent,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [content, setContent] = useState<SiteContent | null>(initialContent);
  const [tab, setTab] = useState<AdminTab>('home');
  const [selectedProjIdx, setSelectedProjIdx] = useState(0);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 3200);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Login gagal.');
        return;
      }
      const cRes = await fetch('/api/admin/content');
      if (cRes.ok) {
        const loaded = (await cRes.json()) as SiteContent;
        setContent(loaded);
        setAuthenticated(true);
        setPassword('');
      }
    } catch {
      setAuthError('Gagal menghubungi server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setContent(null);
  };

  const handleSave = async () => {
    if (!content) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Gagal menyimpan.');
        return;
      }
      setContent(data.content);
      showToast('Perubahan disimpan & langsung live!');
    } catch {
      showToast('Gagal menyimpan perubahan.');
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Reset seluruh konten kembali ke default awal?')) return;
    setSaving(true);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = await res.json();
      if (res.ok && data.content) {
        setContent(data.content);
        setSelectedProjIdx(0);
        showToast('Konten di-reset ke default.');
      }
    } finally {
      setSaving(false);
    }
  };

  const uploadFile = async (file: File, fieldId: string, onSuccess: (url: string) => void) => {
    setUploadingField(fieldId);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Upload gagal.');
        return;
      }
      onSuccess(data.url);
      showToast('File berhasil diunggah! Klik Save Changes untuk menyimpan.');
    } catch {
      showToast('Upload gagal.');
    } finally {
      setUploadingField(null);
    }
  };

  // =========================================================================
  // LOGIN SCREEN
  // =========================================================================
  if (!authenticated || !content) {
    return (
      <main className="min-h-screen bg-[#0a0a0c] text-[#f5f5f0] flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl bg-[#131317] border border-white/12 p-7 space-y-5 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#d42b1c]/15 border border-[#d42b1c]/35 flex items-center justify-center text-[#d42b1c]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg tracking-tight">Portfolio Admin</h1>
              <p className="text-xs text-white/50">Arga Aryanta CMS</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="text-xs font-medium text-white/70 block">
              Password
            </label>
            <input
              id="admin-password"
              name="password"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/12 text-sm text-[#f5f5f0] placeholder:text-white/30 focus:outline-none focus:border-[#d42b1c]"
            />
          </div>

          {authError && <p className="text-xs text-red-400">{authError}</p>}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-2.5 rounded-xl bg-[#d42b1c] hover:bg-[#b52215] text-[#f5f5f0] font-semibold text-sm transition cursor-pointer disabled:opacity-60"
          >
            {authLoading ? 'Memverifikasi...' : 'Masuk ke Admin'}
          </button>

          <p className="text-[11px] text-white/40 text-center">
            Default local password: <code className="text-white/70">arga2026</code> (ubah lewat env{' '}
            <code className="text-white/70">ADMIN_PASSWORD</code>)
          </p>
        </form>
      </main>
    );
  }

  // Helpers to immutably update selected project
  const selectedProject = content.projects[selectedProjIdx] ?? content.projects[0];

  const updateProject = (updater: (p: ProjectItem) => ProjectItem) => {
    setContent((prev) => {
      if (!prev) return prev;
      const next = [...prev.projects];
      next[selectedProjIdx] = updater(next[selectedProjIdx]);
      return { ...prev, projects: next };
    });
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    setContent((prev) => {
      if (!prev) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.projects.length) return prev;
      const next = [...prev.projects];
      [next[idx], next[target]] = [next[target], next[idx]];
      setSelectedProjIdx(target);
      return { ...prev, projects: next };
    });
  };

  const addProject = () => {
    setContent((prev) => {
      if (!prev) return prev;
      const created = createBlankProject();
      const next = [created, ...prev.projects];
      setSelectedProjIdx(0);
      return { ...prev, projects: next };
    });
  };

  const deleteProject = (idx: number) => {
    if (!content || content.projects.length <= 1) {
      showToast('Minimal harus ada 1 proyek.');
      return;
    }
    if (!window.confirm(`Hapus proyek "${content.projects[idx].title}"?`)) return;
    setContent((prev) => {
      if (!prev) return prev;
      const next = prev.projects.filter((_, i) => i !== idx);
      setSelectedProjIdx(Math.max(0, idx - 1));
      return { ...prev, projects: next };
    });
  };

  const inputCls =
    'w-full px-3 py-2 rounded-lg bg-black/35 border border-white/12 text-sm text-[#f5f5f0] placeholder:text-white/30 focus:outline-none focus:border-[#d42b1c]';
  const labelCls = 'block text-[11px] font-semibold uppercase tracking-wider text-white/50 mb-1';

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f5f5f0] pb-20">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-40 bg-[#0a0a0c]/92 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="font-extrabold text-base tracking-tight">Portfolio CMS</span>
            <nav className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
              {(
                [
                  { id: 'home', label: 'Home & Copy', icon: Sparkles },
                  { id: 'projects', label: `Projects (${content.projects.length})`, icon: Layers },
                  { id: 'stack', label: 'Tech Stack', icon: Wrench },
                  { id: 'about', label: 'Profile & About', icon: User },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#f5f5f0] text-[#0a0a0c]'
                        : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium"
            >
              View Site <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white/75 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#d42b1c] hover:bg-[#b52215] text-[#f5f5f0] text-xs font-bold transition cursor-pointer disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white/70 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-[#131317] border border-[#e9ff70]/40 text-sm font-medium text-[#f5f5f0] shadow-2xl">
          <Check className="w-4 h-4 text-[#e9ff70]" />
          {toast}
        </div>
      )}

      <div className="max-w-[1400px] mx-auto px-5 pt-8">
        {/* ================================================================= */}
        {/* TAB 1: HOME & COPY                                                */}
        {/* ================================================================= */}
        {tab === 'home' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
              <h2 className="font-bold text-base">Hero &amp; Manifesto</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Hero First Name</label>
                  <input
                    className={inputCls}
                    value={content.profile.firstName}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, firstName: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Hero Last Name</label>
                  <input
                    className={inputCls}
                    value={content.profile.lastName}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, lastName: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Role Line 1</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.roleLine1}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, roleLine1: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Role Line 2</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.roleLine2}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, roleLine2: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Manifesto Horizontal Text</label>
                <input
                  className={inputCls}
                  value={content.homeCopy.manifestoText}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      homeCopy: { ...content.homeCopy, manifestoText: e.target.value },
                    })
                  }
                />
              </div>
            </section>

            <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
              <h2 className="font-bold text-base">Journey, Bridge &amp; Footer CTA</h2>
              <div>
                <label className={labelCls}>Journey Beat 1</label>
                <input
                  className={inputCls}
                  value={content.homeCopy.journeyBeat1}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      homeCopy: { ...content.homeCopy, journeyBeat1: e.target.value },
                    })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Journey Beat 2 (Top)</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.journeyBeat2Top}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, journeyBeat2Top: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Journey Beat 2 (Bottom)</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.journeyBeat2Bottom}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, journeyBeat2Bottom: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Journey Beat 3 (Top)</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.journeyBeat3Top}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, journeyBeat3Top: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Journey Beat 3 (Bottom)</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.journeyBeat3Bottom}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, journeyBeat3Bottom: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
                <div>
                  <label className={labelCls}>Bridge 1</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.bridgeBeat1}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, bridgeBeat1: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Bridge 2</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.bridgeBeat2}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, bridgeBeat2: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Bridge 3</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.bridgeBeat3}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, bridgeBeat3: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10">
                <div>
                  <label className={labelCls}>CTA Pre-Title</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.ctaPreTitle}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, ctaPreTitle: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>CTA Main Headline</label>
                  <input
                    className={inputCls}
                    value={content.homeCopy.ctaTitle}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        homeCopy: { ...content.homeCopy, ctaTitle: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: PROJECTS & CASE STUDIES                                    */}
        {/* ================================================================= */}
        {tab === 'projects' && selectedProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar Project List */}
            <aside className="lg:col-span-4 rounded-2xl bg-[#131317] border border-white/10 p-4 space-y-3 lg:sticky lg:top-20">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-sm">Daftar Proyek</h2>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#d42b1c] hover:bg-[#b52215] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah
                </button>
              </div>
              <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                {content.projects.map((p, idx) => (
                  <div
                    key={`${p.slug}-${idx}`}
                    onClick={() => setSelectedProjIdx(idx)}
                    className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border transition cursor-pointer ${
                      idx === selectedProjIdx
                        ? 'bg-white/[0.09] border-[#d42b1c]'
                        : 'bg-black/25 border-white/8 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={p.coverImage}
                        alt=""
                        className="w-12 h-8 rounded object-cover bg-black shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{p.title}</div>
                        <div className="text-[10px] text-white/45 truncate">
                          {p.category} · {p.featured ? 'Featured' : 'Archive'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => moveProject(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 rounded bg-white/[0.06] hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveProject(idx, 1)}
                        disabled={idx === content.projects.length - 1}
                        className="p-1 rounded bg-white/[0.06] hover:bg-white/15 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(idx)}
                        className="p-1 rounded bg-red-500/15 text-red-400 hover:bg-red-500/30 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Full Project Editor */}
            <div className="lg:col-span-8 space-y-6">
              {/* Basic Metadata */}
              <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base">Info Utama — {selectedProject.title}</h3>
                  <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedProject.featured}
                      onChange={(e) =>
                        updateProject((p) => ({ ...p, featured: e.target.checked }))
                      }
                      className="accent-[#d42b1c]"
                    />
                    Tampilkan di Home (Works.)
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={labelCls}>Title</label>
                    <input
                      className={inputCls}
                      value={selectedProject.title}
                      onChange={(e) => updateProject((p) => ({ ...p, title: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Short Title (Home Row)</label>
                    <input
                      className={inputCls}
                      value={selectedProject.shortTitle}
                      onChange={(e) => updateProject((p) => ({ ...p, shortTitle: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL Slug</label>
                    <input
                      className={inputCls}
                      value={selectedProject.slug}
                      onChange={(e) =>
                        updateProject((p) => ({
                          ...p,
                          slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, '-'),
                        }))
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Subtitle</label>
                  <input
                    className={inputCls}
                    value={selectedProject.subtitle}
                    onChange={(e) => updateProject((p) => ({ ...p, subtitle: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className={labelCls}>Category</label>
                    <select
                      className={inputCls}
                      value={selectedProject.category}
                      onChange={(e) =>
                        updateProject((p) => ({ ...p, category: e.target.value as ProjectCategory }))
                      }
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c} className="bg-[#131317]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Status</label>
                    <select
                      className={inputCls}
                      value={selectedProject.status}
                      onChange={(e) =>
                        updateProject((p) => ({
                          ...p,
                          status: e.target.value as ProjectItem['status'],
                        }))
                      }
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s} className="bg-[#131317]">
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Year</label>
                    <input
                      className={inputCls}
                      value={selectedProject.year}
                      onChange={(e) => updateProject((p) => ({ ...p, year: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>3D Hardware Model</label>
                    <select
                      className={inputCls}
                      value={selectedProject.has3DModel ?? ''}
                      onChange={(e) =>
                        updateProject((p) => ({
                          ...p,
                          has3DModel: (e.target.value || null) as ProjectItem['has3DModel'],
                        }))
                      }
                    >
                      <option value="" className="bg-[#131317]">None</option>
                      <option value="iopakan" className="bg-[#131317]">ioPakan V3</option>
                      <option value="nodus" className="bg-[#131317]">Nodus V4</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className={labelCls}>Role</label>
                    <input
                      className={inputCls}
                      value={selectedProject.role}
                      onChange={(e) => updateProject((p) => ({ ...p, role: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Organization</label>
                    <input
                      className={inputCls}
                      value={selectedProject.organization}
                      onChange={(e) =>
                        updateProject((p) => ({ ...p, organization: e.target.value }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Period</label>
                    <input
                      className={inputCls}
                      value={selectedProject.period}
                      onChange={(e) => updateProject((p) => ({ ...p, period: e.target.value }))}
                    />
                  </div>
                </div>

                {/* Cover Image Upload */}
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-end">
                  <div className="flex-1 w-full">
                    <label className={labelCls}>Cover Image URL</label>
                    <input
                      className={inputCls}
                      value={selectedProject.coverImage}
                      onChange={(e) =>
                        updateProject((p) => ({ ...p, coverImage: e.target.value }))
                      }
                    />
                  </div>
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.08] hover:bg-white/15 border border-white/12 text-xs font-semibold cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingField === 'cover' ? 'Uploading...' : 'Upload Cover'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          uploadFile(f, 'cover', (url) =>
                            updateProject((p) => ({ ...p, coverImage: url }))
                          );
                        }
                      }}
                    />
                  </label>
                </div>

                <div>
                  <label className={labelCls}>Summary</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={selectedProject.summary}
                    onChange={(e) => updateProject((p) => ({ ...p, summary: e.target.value }))}
                  />
                </div>

                <div>
                  <label className={labelCls}>Tech Stack (pisahkan dengan koma)</label>
                  <input
                    className={inputCls}
                    value={selectedProject.stack.join(', ')}
                    onChange={(e) =>
                      updateProject((p) => ({
                        ...p,
                        stack: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                  />
                </div>
              </section>

              {/* Project Links (GitHub, Live Demo, Docs) */}
              <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base">
                    Links &amp; Repositories ({(selectedProject.links ?? []).length})
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateProject((p) => ({
                        ...p,
                        links: [
                          ...(p.links ?? []),
                          { label: 'GitHub Repository', url: 'https://github.com/Araraga/', type: 'github' },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Link
                  </button>
                </div>
                <div className="space-y-2.5">
                  {(selectedProject.links ?? []).length === 0 && (
                    <p className="text-xs text-white/45">
                      Belum ada link. Klik &ldquo;Tambah Link&rdquo; untuk menambahkan GitHub repo, Live Demo, atau Dokumentasi.
                    </p>
                  )}
                  {(selectedProject.links ?? []).map((lnk, lIdx) => (
                    <div
                      key={lIdx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-3 rounded-xl bg-black/30 border border-white/10 items-center"
                    >
                      <select
                        className={`${inputCls} sm:col-span-2`}
                        value={lnk.type ?? 'github'}
                        onChange={(e) =>
                          updateProject((p) => {
                            const next = [...(p.links ?? [])];
                            next[lIdx] = {
                              ...next[lIdx],
                              type: e.target.value as NonNullable<ProjectItem['links']>[number]['type'],
                            };
                            return { ...p, links: next };
                          })
                        }
                      >
                        <option value="github" className="bg-[#131317]">GitHub</option>
                        <option value="live" className="bg-[#131317]">Live</option>
                        <option value="demo" className="bg-[#131317]">Demo</option>
                        <option value="docs" className="bg-[#131317]">Docs</option>
                        <option value="other" className="bg-[#131317]">Other</option>
                      </select>
                      <input
                        className={`${inputCls} sm:col-span-4`}
                        placeholder="Label (e.g. GitHub Repo)"
                        value={lnk.label}
                        onChange={(e) =>
                          updateProject((p) => {
                            const next = [...(p.links ?? [])];
                            next[lIdx] = { ...next[lIdx], label: e.target.value };
                            return { ...p, links: next };
                          })
                        }
                      />
                      <input
                        className={`${inputCls} sm:col-span-5`}
                        placeholder="https://..."
                        value={lnk.url}
                        onChange={(e) =>
                          updateProject((p) => {
                            const next = [...(p.links ?? [])];
                            next[lIdx] = { ...next[lIdx], url: e.target.value };
                            return { ...p, links: next };
                          })
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateProject((p) => ({
                            ...p,
                            links: (p.links ?? []).filter((_, i) => i !== lIdx),
                          }))
                        }
                        className="sm:col-span-1 p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Background & Brainstorming */}
              <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
                <h3 className="font-bold text-base">Background &amp; Brainstorming</h3>
                <div>
                  <label className={labelCls}>Background Headline</label>
                  <input
                    className={inputCls}
                    value={selectedProject.background.headline}
                    onChange={(e) =>
                      updateProject((p) => ({
                        ...p,
                        background: { ...p.background, headline: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Background Narrative</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={selectedProject.background.narrative}
                    onChange={(e) =>
                      updateProject((p) => ({
                        ...p,
                        background: { ...p.background, narrative: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Empathy Mapping Mindset</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={selectedProject.brainstorm.empathy.mindset}
                      onChange={(e) =>
                        updateProject((p) => ({
                          ...p,
                          brainstorm: {
                            ...p.brainstorm,
                            empathy: { ...p.brainstorm.empathy, mindset: e.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Journey Flow</label>
                    <textarea
                      rows={2}
                      className={inputCls}
                      value={selectedProject.brainstorm.journey.flow}
                      onChange={(e) =>
                        updateProject((p) => ({
                          ...p,
                          brainstorm: {
                            ...p.brainstorm,
                            journey: { ...p.brainstorm.journey, flow: e.target.value },
                          },
                        }))
                      }
                    />
                  </div>
                </div>
              </section>

              {/* Gallery Slides */}
              <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base">Gallery Slides ({selectedProject.gallery.length})</h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateProject((p) => ({
                        ...p,
                        gallery: [
                          ...p.gallery,
                          { src: p.coverImage, caption: 'New slide caption', tag: 'Gallery' },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Slide
                  </button>
                </div>
                <div className="space-y-3">
                  {selectedProject.gallery.map((g, gIdx) => (
                    <div
                      key={gIdx}
                      className="p-3.5 rounded-xl bg-black/30 border border-white/10 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          className={`${inputCls} flex-1`}
                          value={g.src}
                          placeholder="Image URL"
                          onChange={(e) =>
                            updateProject((p) => {
                              const next = [...p.gallery];
                              next[gIdx] = { ...next[gIdx], src: e.target.value };
                              return { ...p, gallery: next };
                            })
                          }
                        />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          {uploadingField === `gal-${gIdx}` ? '...' : 'Upload'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) {
                                uploadFile(f, `gal-${gIdx}`, (url) =>
                                  updateProject((p) => {
                                    const next = [...p.gallery];
                                    next[gIdx] = { ...next[gIdx], src: url };
                                    return { ...p, gallery: next };
                                  })
                                );
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            updateProject((p) => ({
                              ...p,
                              gallery: p.gallery.filter((_, i) => i !== gIdx),
                            }))
                          }
                          className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          className={`${inputCls} sm:col-span-2`}
                          value={g.caption}
                          placeholder="Caption"
                          onChange={(e) =>
                            updateProject((p) => {
                              const next = [...p.gallery];
                              next[gIdx] = { ...next[gIdx], caption: e.target.value };
                              return { ...p, gallery: next };
                            })
                          }
                        />
                        <input
                          className={inputCls}
                          value={g.tag}
                          placeholder="Tag"
                          onChange={(e) =>
                            updateProject((p) => {
                              const next = [...p.gallery];
                              next[gIdx] = { ...next[gIdx], tag: e.target.value };
                              return { ...p, gallery: next };
                            })
                          }
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: TECH STACK                                                 */}
        {/* ================================================================= */}
        {tab === 'stack' && (
          <div className="space-y-6">
            {content.toolkitGroups.map((grp, gIdx) => (
              <section
                key={grp.id}
                className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex-1 min-w-[220px]">
                    <label className={labelCls}>Group Label</label>
                    <input
                      className={inputCls}
                      value={grp.label}
                      onChange={(e) => {
                        const next = [...content.toolkitGroups];
                        next[gIdx] = { ...next[gIdx], label: e.target.value };
                        setContent({ ...content, toolkitGroups: next });
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...content.toolkitGroups];
                      next[gIdx] = {
                        ...next[gIdx],
                        cards: [
                          ...next[gIdx].cards,
                          { name: 'New Tech', tag: 'Category', glow: '#38bdf8', shortCode: 'NT' },
                        ],
                      };
                      setContent({ ...content, toolkitGroups: next });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer mt-4"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Kartu
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {grp.cards.map((card, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3.5 rounded-xl bg-black/30 border border-white/10 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          className={`${inputCls} flex-1`}
                          value={card.name}
                          placeholder="Name"
                          onChange={(e) => {
                            const next = [...content.toolkitGroups];
                            const cards = [...next[gIdx].cards];
                            cards[cIdx] = { ...cards[cIdx], name: e.target.value };
                            next[gIdx] = { ...next[gIdx], cards };
                            setContent({ ...content, toolkitGroups: next });
                          }}
                        />
                        <input
                          type="color"
                          value={card.glow}
                          onChange={(e) => {
                            const next = [...content.toolkitGroups];
                            const cards = [...next[gIdx].cards];
                            cards[cIdx] = { ...cards[cIdx], glow: e.target.value };
                            next[gIdx] = { ...next[gIdx], cards };
                            setContent({ ...content, toolkitGroups: next });
                          }}
                          className="w-9 h-9 rounded-lg bg-transparent border border-white/15 cursor-pointer"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const next = [...content.toolkitGroups];
                            next[gIdx] = {
                              ...next[gIdx],
                              cards: next[gIdx].cards.filter((_, i) => i !== cIdx),
                            };
                            setContent({ ...content, toolkitGroups: next });
                          }}
                          className="p-2 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <input
                        className={inputCls}
                        value={card.tag}
                        placeholder="Tag"
                        onChange={(e) => {
                          const next = [...content.toolkitGroups];
                          const cards = [...next[gIdx].cards];
                          cards[cIdx] = { ...cards[cIdx], tag: e.target.value };
                          next[gIdx] = { ...next[gIdx], cards };
                          setContent({ ...content, toolkitGroups: next });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: PROFILE & ABOUT                                            */}
        {/* ================================================================= */}
        {tab === 'about' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
              <h2 className="font-bold text-base">Identitas, Foto &amp; Kontak</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input
                    className={inputCls}
                    value={content.profile.fullName}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, fullName: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Location</label>
                  <input
                    className={inputCls}
                    value={content.profile.location}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, location: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Email</label>
                  <input
                    className={inputCls}
                    value={content.profile.email}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, email: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>WhatsApp URL</label>
                  <input
                    className={inputCls}
                    value={content.profile.whatsappUrl}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, whatsappUrl: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>LinkedIn URL</label>
                  <input
                    className={inputCls}
                    value={content.profile.linkedin}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, linkedin: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>GitHub URL</label>
                  <input
                    className={inputCls}
                    value={content.profile.github}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, github: e.target.value },
                      })
                    }
                  />
                </div>
              </div>

              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className={labelCls}>Portrait Image URL</label>
                  <input
                    className={inputCls}
                    value={content.profile.portraitUrl}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, portraitUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingField === 'portrait' ? '...' : 'Upload Foto'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadFile(f, 'portrait', (url) =>
                          setContent((prev) =>
                            prev ? { ...prev, profile: { ...prev.profile, portraitUrl: url } } : prev
                          )
                        );
                      }
                    }}
                  />
                </label>
              </div>

              <div className="flex items-end gap-3">
                <div className="flex-1">
                  <label className={labelCls}>Resume PDF URL</label>
                  <input
                    className={inputCls}
                    value={content.profile.cvUrl}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        profile: { ...content.profile, cvUrl: e.target.value },
                      })
                    }
                  />
                </div>
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  {uploadingField === 'cv' ? '...' : 'Upload PDF'}
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        uploadFile(f, 'cv', (url) =>
                          setContent((prev) =>
                            prev ? { ...prev, profile: { ...prev.profile, cvUrl: url } } : prev
                          )
                        );
                      }
                    }}
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
              <h2 className="font-bold text-base">Bio &amp; Availability</h2>
              <div>
                <label className={labelCls}>Availability Label (Footer CTA)</label>
                <input
                  className={inputCls}
                  value={content.profile.availability}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      profile: { ...content.profile, availability: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Extended Bio (Halaman About)</label>
                <textarea
                  rows={5}
                  className={inputCls}
                  value={content.profile.bioExtended}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      profile: { ...content.profile, bioExtended: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Highlights (Stat Cards)</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {content.profile.highlights.map((h, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-black/30 border border-white/10 space-y-1.5">
                      <input
                        className={inputCls}
                        value={h.value}
                        onChange={(e) => {
                          const next = [...content.profile.highlights];
                          next[i] = { ...next[i], value: e.target.value };
                          setContent({
                            ...content,
                            profile: { ...content.profile, highlights: next },
                          });
                        }}
                      />
                      <input
                        className={inputCls}
                        value={h.label}
                        onChange={(e) => {
                          const next = [...content.profile.highlights];
                          next[i] = { ...next[i], label: e.target.value };
                          setContent({
                            ...content,
                            profile: { ...content.profile, highlights: next },
                          });
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Education & Certifications (including Unsoed GPA) */}
            <section className="lg:col-span-2 rounded-2xl bg-[#131317] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-base">
                  Education &amp; Certifications ({content.profile.education.length})
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    setContent({
                      ...content,
                      profile: {
                        ...content.profile,
                        education: [
                          ...content.profile.education,
                          {
                            school: 'Institution Name',
                            degree: 'Degree / Program',
                            period: '2026',
                            detail: 'GPA / Certifications',
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/15 text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Education
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {content.profile.education.map((edu, eIdx) => (
                  <div
                    key={eIdx}
                    className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white/60">
                        Education #{eIdx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setContent({
                            ...content,
                            profile: {
                              ...content.profile,
                              education: content.profile.education.filter((_, i) => i !== eIdx),
                            },
                          })
                        }
                        className="p-1.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>School / University</label>
                        <input
                          className={inputCls}
                          value={edu.school}
                          onChange={(e) => {
                            const next = [...content.profile.education];
                            next[eIdx] = { ...next[eIdx], school: e.target.value };
                            setContent({
                              ...content,
                              profile: { ...content.profile, education: next },
                            });
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Period</label>
                        <input
                          className={inputCls}
                          value={edu.period}
                          onChange={(e) => {
                            const next = [...content.profile.education];
                            next[eIdx] = { ...next[eIdx], period: e.target.value };
                            setContent({
                              ...content,
                              profile: { ...content.profile, education: next },
                            });
                          }}
                        />
                      </div>
                    </div>
                    <div>
                      <label className={labelCls}>Degree / Major</label>
                      <input
                        className={inputCls}
                        value={edu.degree}
                        onChange={(e) => {
                          const next = [...content.profile.education];
                          next[eIdx] = { ...next[eIdx], degree: e.target.value };
                          setContent({
                            ...content,
                            profile: { ...content.profile, education: next },
                          });
                        }}
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Detail (GPA / Certifications)</label>
                      <input
                        className={inputCls}
                        value={edu.detail}
                        placeholder="e.g. GPA: 3.75 / 4.00"
                        onChange={(e) => {
                          const next = [...content.profile.education];
                          next[eIdx] = { ...next[eIdx], detail: e.target.value };
                          setContent({
                            ...content,
                            profile: { ...content.profile, education: next },
                          });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
