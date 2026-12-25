'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Briefcase,
  Check,
  Database,
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Plus,
  Save,
  Settings,
  Trash2,
  Wrench,
} from 'lucide-react';
import { API_BASE_URL } from '@/lib/api';
import { DEFAULT_PORTFOLIO } from '@/lib/default-data';
import type { PortfolioPayload, InquiryItem } from '@/lib/types';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const USE_NEST = Boolean(API_BASE_URL);

type TabKey =
  | 'overview'
  | 'settings'
  | 'projects'
  | 'experiences'
  | 'blog_posts'
  | 'testimonials'
  | 'skill_categories'
  | 'inquiries';

const TABS: { key: TabKey; label: string; icon: any }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'settings', label: 'Hero & Profile', icon: Settings },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'experiences', label: 'Experience', icon: Briefcase },
  { key: 'blog_posts', label: 'Blog Posts', icon: FileText },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { key: 'skill_categories', label: 'Skills', icon: Wrench },
  { key: 'inquiries', label: 'Inquiries', icon: Inbox },
];

export default function AdminDashboardClient() {
  const [token, setToken] = useState<string>('');
  const [email, setEmail] = useState('ridoy101090@gmail.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<TabKey>('overview');
  const [portfolio, setPortfolio] = useState<PortfolioPayload>(DEFAULT_PORTFOLIO);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [apiConnected, setApiConnected] = useState(false);
  const [toast, setToast] = useState('');
  const [settingsForm, setSettingsForm] = useState<Record<string, any>>(DEFAULT_PORTFOLIO.site_settings);

  const [newProject, setNewProject] = useState({
    title: '',
    slug: '',
    problem_headline: '',
    project_type: 'Client platform',
    impact_summary: '',
    tech_stack: 'Next.js, NestJS, PostgreSQL, Supabase',
    live_url: '',
    github_url: '',
    featured_on_home: true,
    is_open_source: false,
  });

  const [newPost, setNewPost] = useState({
    title: '',
    slug: '',
    category: 'Engineering',
    excerpt: '',
    content: '',
    read_time_minutes: 5,
    is_published: true,
    featured_on_home: true,
  });

  const [newTestimonial, setNewTestimonial] = useState({
    author_name: '',
    initials: '',
    role_title: '',
    company_name: '',
    highlight_quote: '',
    full_quote: '',
  });

  const [newExperience, setNewExperience] = useState({
    job_title: '',
    company_name: '',
    location: 'Remote',
    work_mode: 'Remote',
    start_date: '2025',
    end_date: 'Present',
    summary: '',
    is_current: false,
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const supaHeaders = useCallback(
    (authToken: string) => ({
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${authToken || SUPABASE_ANON_KEY}`,
    }),
    [],
  );

  const loadData = useCallback(
    async (authToken: string) => {
      if (USE_NEST) {
        try {
          const res = await fetch(`${API_BASE_URL}/portfolio`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            setPortfolio(data);
            setSettingsForm(data.site_settings || DEFAULT_PORTFOLIO.site_settings);
            setApiConnected(true);
          }
          if (authToken) {
            const inqRes = await fetch(`${API_BASE_URL}/admin/inquiries`, {
              headers: { Authorization: `Bearer ${authToken}` },
              cache: 'no-store',
            });
            if (inqRes.ok) setInquiries(await inqRes.json());
          }
          return;
        } catch {
          setApiConnected(false);
        }
      }

      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        try {
          const fetchTbl = async (tbl: string, q = 'select=*&order=display_order.asc') => {
            const r = await fetch(`${SUPABASE_URL}/rest/v1/${tbl}?${q}`, {
              headers: supaHeaders(authToken),
              cache: 'no-store',
            });
            return r.ok ? r.json() : null;
          };
          const [
            settingsRows,
            projects,
            experiences,
            blog_posts,
            testimonials,
            skill_categories,
            inqs,
          ] = await Promise.all([
            fetchTbl('site_settings', 'select=*&id=eq.1'),
            fetchTbl('projects'),
            fetchTbl('experiences'),
            fetchTbl('blog_posts'),
            fetchTbl('testimonials'),
            fetchTbl('skill_categories'),
            authToken ? fetchTbl('contact_inquiries', 'select=*&order=created_at.desc') : Promise.resolve([]),
          ]);
          if (settingsRows && settingsRows[0]) {
            setPortfolio((prev) => ({
              ...prev,
              mode: 'supabase',
              site_settings: settingsRows[0],
              projects: projects || prev.projects,
              experiences: experiences || prev.experiences,
              blog_posts: blog_posts || prev.blog_posts,
              testimonials: testimonials || prev.testimonials,
              skill_categories: skill_categories || prev.skill_categories,
            }));
            setSettingsForm(settingsRows[0]);
            if (Array.isArray(inqs)) setInquiries(inqs);
            setApiConnected(true);
          }
        } catch {
          setApiConnected(false);
        }
      }
    },
    [supaHeaders],
  );

  useEffect(() => {
    const saved = window.localStorage.getItem('irfan_admin_token') || '';
    if (saved) {
      setToken(saved);
      loadData(saved);
    } else {
      loadData('');
    }
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      if (USE_NEST) {
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          setLoginError(err.message || 'Invalid credentials');
          setLoading(false);
          return;
        }
        const data = await res.json();
        window.localStorage.setItem('irfan_admin_token', data.token);
        setToken(data.token);
        await loadData(data.token);
      } else if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_ANON_KEY,
          },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.access_token) {
          setLoginError(
            data.error_description ||
              data.msg ||
              'Invalid Supabase admin login. Create your user once in Supabase Auth -> Users.',
          );
          setLoading(false);
          return;
        }
        window.localStorage.setItem('irfan_admin_token', data.access_token);
        setToken(data.access_token);
        await loadData(data.access_token);
      } else {
        setLoginError('No backend API or Supabase URL configured.');
      }
    } catch {
      setLoginError('Unable to sign in right now. Please try again.');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    window.localStorage.removeItem('irfan_admin_token');
    setToken('');
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload: Record<string, any> = { ...settingsForm, updated_at: new Date().toISOString() };
      delete payload.id;
      const res = USE_NEST
        ? await fetch(`${API_BASE_URL}/settings`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(settingsForm),
          })
        : await fetch(`${SUPABASE_URL}/rest/v1/site_settings?id=eq.1`, {
            method: 'PATCH',
            headers: { ...supaHeaders(token), Prefer: 'return=representation' },
            body: JSON.stringify(payload),
          });
      if (!res.ok) throw new Error('Save failed');
      notify('Hero & profile saved to database.');
      await loadData(token);
    } catch {
      notify('Could not save — verify admin permissions.');
    }
  };

  const createRow = async (collection: string, body: Record<string, any>) => {
    return USE_NEST
      ? fetch(`${API_BASE_URL}/${collection}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(body),
        })
      : fetch(`${SUPABASE_URL}/rest/v1/${collection}`, {
          method: 'POST',
          headers: { ...supaHeaders(token), Prefer: 'return=representation' },
          body: JSON.stringify(body),
        });
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;
    const slug =
      newProject.slug ||
      newProject.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const res = await createRow('projects', {
      ...newProject,
      slug,
      tagline: newProject.problem_headline.slice(0, 90),
      status: 'Live',
      role: 'Lead Full-Stack Engineer',
      date_range: '2026',
      tech_stack: newProject.tech_stack.split(',').map((s) => s.trim()).filter(Boolean),
      highlights: [],
      case_study: { in_short: newProject.problem_headline },
      display_order: portfolio.projects.length + 1,
    });
    if (res.ok) {
      setNewProject({
        title: '',
        slug: '',
        problem_headline: '',
        project_type: 'Client platform',
        impact_summary: '',
        tech_stack: 'Next.js, NestJS, PostgreSQL, Supabase',
        live_url: '',
        github_url: '',
        featured_on_home: true,
        is_open_source: false,
      });
      notify('Project saved.');
      await loadData(token);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.title) return;
    const slug =
      newPost.slug ||
      newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const res = await createRow('blog_posts', {
      ...newPost,
      slug,
      published_at: new Date().toISOString().slice(0, 10),
      display_order: portfolio.blog_posts.length + 1,
    });
    if (res.ok) {
      setNewPost({
        title: '',
        slug: '',
        category: 'Engineering',
        excerpt: '',
        content: '',
        read_time_minutes: 5,
        is_published: true,
        featured_on_home: true,
      });
      notify('Blog post published.');
      await loadData(token);
    }
  };

  const handleCreateTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.author_name || !newTestimonial.highlight_quote) return;
    const initials =
      newTestimonial.initials ||
      newTestimonial.author_name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
    const res = await createRow('testimonials', {
      ...newTestimonial,
      initials,
      relationship: 'Client',
      full_quote: newTestimonial.full_quote || newTestimonial.highlight_quote,
      display_order: portfolio.testimonials.length + 1,
    });
    if (res.ok) {
      setNewTestimonial({
        author_name: '',
        initials: '',
        role_title: '',
        company_name: '',
        highlight_quote: '',
        full_quote: '',
      });
      notify('Testimonial added.');
      await loadData(token);
    }
  };

  const handleCreateExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExperience.job_title || !newExperience.company_name) return;
    const res = await createRow('experiences', {
      ...newExperience,
      company_type: 'Software Engineering',
      scope_tags: [],
      responsibilities: [],
      linked_products: [],
      display_order: portfolio.experiences.length + 1,
    });
    if (res.ok) {
      setNewExperience({
        job_title: '',
        company_name: '',
        location: 'Remote',
        work_mode: 'Remote',
        start_date: '2025',
        end_date: 'Present',
        summary: '',
        is_current: false,
      });
      notify('Experience added.');
      await loadData(token);
    }
  };

  const handleDelete = async (collection: string, id: string) => {
    const res = USE_NEST
      ? await fetch(`${API_BASE_URL}/${collection}/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        })
      : await fetch(`${SUPABASE_URL}/rest/v1/${collection}?id=eq.${encodeURIComponent(id)}`, {
          method: 'DELETE',
          headers: supaHeaders(token),
        });
    if (res.ok) {
      notify('Deleted.');
      await loadData(token);
    }
  };

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafaf8] px-5">
        <div className="w-full max-w-md rounded-[28px] border border-[#e7e5df] bg-white p-8 shadow-[0_24px_60px_-30px_rgba(17,17,16,0.18)]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] text-[#5f5e59] hover:text-[#111110]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </Link>
          <h1 className="font-editorial mt-5 text-[42px] leading-none text-[#111110]">
            Admin <span className="italic">studio</span>
          </h1>
          <p className="mt-2 text-[14px] text-[#5f5e59]">
            Sign in to manage hero copy, projects, blog posts, and inquiries directly in Supabase PostgreSQL.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-2.5 text-[14px] outline-none focus:border-[#111110]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your Supabase admin password"
                className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-2.5 text-[14px] outline-none focus:border-[#111110]"
              />
            </div>
            {loginError && (
              <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
                {loginError}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#111110] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#2a2a28] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in to Admin'}
            </button>
          </form>

          <div className="mt-6 rounded-xl bg-[#fafaf8] p-3.5 text-[12px] text-[#5f5e59]">
            Backend: <code className="text-[#111110]">{USE_NEST ? API_BASE_URL : 'Supabase Auth & Postgres'}</code>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#111110] px-5 py-3 text-[13px] font-medium text-white shadow-lg">
          <Check className="h-4 w-4 text-[#d9f99d]" />
          {toast}
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:px-8 lg:grid-cols-12">
        <aside className="rounded-[26px] border border-[#e7e5df] bg-white p-5 lg:col-span-3 lg:self-start">
          <div className="flex items-center justify-between px-2">
            <Link href="/" className="text-[19px] font-semibold tracking-tight text-[#111110]">
              Irfan<span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#111110] align-super" />
            </Link>
            <span className="rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
              CMS
            </span>
          </div>

          <nav className="mt-6 space-y-1">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                  tab === key
                    ? 'bg-[#111110] text-white'
                    : 'text-[#5f5e59] hover:bg-[#f2f1ed] hover:text-[#111110]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>

          <div className="mt-6 border-t border-[#f0eee8] pt-4">
            <div className="mb-3 flex items-center gap-2 px-2 text-[12px] text-[#5f5e59]">
              <Database className="h-3.5 w-3.5" />
              {apiConnected ? `Connected (${portfolio.mode})` : 'Offline'}
            </div>
            <Link
              href="/"
              className="mb-1 flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium text-[#5f5e59] hover:bg-[#f2f1ed]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              View live site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium text-red-700 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </aside>

        <section className="space-y-6 lg:col-span-9">
          {tab === 'overview' && (
            <div className="rounded-[26px] border border-[#e7e5df] bg-white p-8">
              <h1 className="font-editorial text-[42px] leading-none text-[#111110]">
                Portfolio <span className="italic">overview</span>
              </h1>
              <p className="mt-2 text-[14.5px] text-[#5f5e59]">
                Connected live to Supabase PostgreSQL (`irfan-portfolio`). Every update reflects immediately on `irfanhasan.xyz`.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: 'Projects', count: portfolio.projects.length },
                  { label: 'Experience roles', count: portfolio.experiences.length },
                  { label: 'Blog posts', count: portfolio.blog_posts.length },
                  { label: 'Inquiries', count: inquiries.length },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-[#e7e5df] bg-[#fafaf8] p-5">
                    <p className="font-editorial text-[40px] leading-none text-[#111110]">{s.count}</p>
                    <p className="mt-2 text-[13px] text-[#5f5e59]">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <form
              onSubmit={handleSaveSettings}
              className="space-y-6 rounded-[26px] border border-[#e7e5df] bg-white p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-editorial text-[38px] leading-none text-[#111110]">
                    Hero & Profile
                  </h1>
                  <p className="mt-1 text-[13.5px] text-[#5f5e59]">
                    Customize headlines, portrait URL, floating cards, and contact links.
                  </p>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-6 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#2a2a28]"
                >
                  <Save className="h-4 w-4" />
                  Save changes
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {[
                  ['owner_name', 'Full Name'],
                  ['brand_name', 'Header Wordmark'],
                  ['hero_title_line1', 'Hero Headline Line 1'],
                  ['hero_title_line2', 'Hero Headline Line 2 (Italic)'],
                  ['portrait_url', 'Portrait Image URL'],
                  ['location', 'Location'],
                  ['availability_text', 'Availability Status'],
                  ['email', 'Email'],
                  ['phone', 'Phone'],
                  ['whatsapp', 'WhatsApp'],
                  ['linkedin_url', 'LinkedIn URL'],
                  ['github_url', 'GitHub URL'],
                  ['hero_left_card_title', 'Left Card Title'],
                  ['hero_right_card_title', 'Right Card Title'],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={settingsForm[key] || ''}
                      onChange={(e) =>
                        setSettingsForm((prev) => ({ ...prev, [key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] text-[#111110] outline-none focus:border-[#111110]"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">
                  Hero Subtitle
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.hero_subtitle || ''}
                  onChange={(e) =>
                    setSettingsForm((prev) => ({ ...prev, hero_subtitle: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110]"
                />
              </div>
            </form>
          )}

          {tab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleCreateProject}
                className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-7"
              >
                <h2 className="font-editorial text-[34px] leading-none text-[#111110]">Add project</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  <input required placeholder="Project title *" value={newProject.title} onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Type (SaaS product / Client platform / Open source)" value={newProject.project_type} onChange={(e) => setNewProject((p) => ({ ...p, project_type: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Impact summary" value={newProject.impact_summary} onChange={(e) => setNewProject((p) => ({ ...p, impact_summary: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Tech stack (comma separated)" value={newProject.tech_stack} onChange={(e) => setNewProject((p) => ({ ...p, tech_stack: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                </div>
                <textarea required rows={2} placeholder="Problem-led headline / short description *" value={newProject.problem_headline} onChange={(e) => setNewProject((p) => ({ ...p, problem_headline: e.target.value }))} className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                <div className="flex flex-wrap items-center gap-4 text-[13px]">
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={newProject.featured_on_home} onChange={(e) => setNewProject((p) => ({ ...p, featured_on_home: e.target.checked }))} /> Featured on home</label>
                  <label className="inline-flex items-center gap-2"><input type="checkbox" checked={newProject.is_open_source} onChange={(e) => setNewProject((p) => ({ ...p, is_open_source: e.target.checked }))} /> Open source</label>
                  <button type="submit" className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2 text-[13px] font-medium text-white"><Plus className="h-4 w-4" /> Add project</button>
                </div>
              </form>
              <div className="space-y-3">
                {portfolio.projects.map((p) => (
                  <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e7e5df] bg-white px-5 py-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111110]">{p.title}</p>
                      <p className="text-[12.5px] text-[#5f5e59]">{p.project_type} · {p.slug}</p>
                    </div>
                    <button type="button" onClick={() => handleDelete('projects', p.id)} className="inline-flex items-center gap-1 rounded-full border border-[#e7e5df] px-3.5 py-1.5 text-[12px] text-red-700 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'experiences' && (
            <div className="space-y-6">
              <form onSubmit={handleCreateExperience} className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-7">
                <h2 className="font-editorial text-[34px] leading-none text-[#111110]">Add experience</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  <input required placeholder="Job title *" value={newExperience.job_title} onChange={(e) => setNewExperience((x) => ({ ...x, job_title: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input required placeholder="Company name *" value={newExperience.company_name} onChange={(e) => setNewExperience((x) => ({ ...x, company_name: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Start date" value={newExperience.start_date} onChange={(e) => setNewExperience((x) => ({ ...x, start_date: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="End date" value={newExperience.end_date} onChange={(e) => setNewExperience((x) => ({ ...x, end_date: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                </div>
                <textarea rows={2} placeholder="Role summary" value={newExperience.summary} onChange={(e) => setNewExperience((x) => ({ ...x, summary: e.target.value }))} className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2 text-[13px] font-medium text-white"><Plus className="h-4 w-4" /> Add role</button>
              </form>
              <div className="space-y-3">
                {portfolio.experiences.map((exp) => (
                  <div key={exp.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#e7e5df] bg-white px-5 py-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111110]">{exp.job_title}</p>
                      <p className="text-[12.5px] text-[#5f5e59]">{exp.company_name} · {exp.start_date} – {exp.end_date}</p>
                    </div>
                    <button type="button" onClick={() => handleDelete('experiences', exp.id)} className="rounded-full border border-[#e7e5df] px-3.5 py-1.5 text-[12px] text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'blog_posts' && (
            <div className="space-y-6">
              <form onSubmit={handleCreatePost} className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-7">
                <h2 className="font-editorial text-[34px] leading-none text-[#111110]">Write blog post</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  <input required placeholder="Article title *" value={newPost.title} onChange={(e) => setNewPost((p) => ({ ...p, title: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Category" value={newPost.category} onChange={(e) => setNewPost((p) => ({ ...p, category: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                </div>
                <input placeholder="Short excerpt" value={newPost.excerpt} onChange={(e) => setNewPost((p) => ({ ...p, excerpt: e.target.value }))} className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                <textarea rows={5} placeholder="Content" value={newPost.content} onChange={(e) => setNewPost((p) => ({ ...p, content: e.target.value }))} className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2 text-[13px] font-medium text-white"><Plus className="h-4 w-4" /> Publish post</button>
              </form>
              <div className="space-y-3">
                {portfolio.blog_posts.map((post) => (
                  <div key={post.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#e7e5df] bg-white px-5 py-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111110]">{post.title}</p>
                      <p className="text-[12.5px] text-[#5f5e59]">{post.category} · {post.published_at}</p>
                    </div>
                    <button type="button" onClick={() => handleDelete('blog_posts', post.id)} className="rounded-full border border-[#e7e5df] px-3.5 py-1.5 text-[12px] text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'testimonials' && (
            <div className="space-y-6">
              <form onSubmit={handleCreateTestimonial} className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-7">
                <h2 className="font-editorial text-[34px] leading-none text-[#111110]">Add testimonial</h2>
                <div className="grid gap-3 md:grid-cols-3">
                  <input required placeholder="Author name *" value={newTestimonial.author_name} onChange={(e) => setNewTestimonial((t) => ({ ...t, author_name: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Role title" value={newTestimonial.role_title} onChange={(e) => setNewTestimonial((t) => ({ ...t, role_title: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                  <input placeholder="Company" value={newTestimonial.company_name} onChange={(e) => setNewTestimonial((t) => ({ ...t, company_name: e.target.value }))} className="rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                </div>
                <input required placeholder="Highlight quote *" value={newTestimonial.highlight_quote} onChange={(e) => setNewTestimonial((t) => ({ ...t, highlight_quote: e.target.value }))} className="w-full rounded-xl border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]" />
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2 text-[13px] font-medium text-white"><Plus className="h-4 w-4" /> Add testimonial</button>
              </form>
              <div className="space-y-3">
                {portfolio.testimonials.map((t) => (
                  <div key={t.id} className="flex items-center justify-between gap-4 rounded-2xl border border-[#e7e5df] bg-white px-5 py-4">
                    <div>
                      <p className="text-[14.5px] font-semibold text-[#111110]">{t.author_name}</p>
                      <p className="text-[12.5px] text-[#5f5e59]">“{t.highlight_quote}”</p>
                    </div>
                    <button type="button" onClick={() => handleDelete('testimonials', t.id)} className="rounded-full border border-[#e7e5df] px-3.5 py-1.5 text-[12px] text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'skill_categories' && (
            <div className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-8">
              <h1 className="font-editorial text-[38px] leading-none text-[#111110]">Skills matrix</h1>
              <div className="divide-y divide-[#e7e5df]">
                {portfolio.skill_categories.map((cat) => (
                  <div key={cat.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="text-[15px] font-semibold text-[#111110]">{cat.name}</p>
                      <p className="mt-1 text-[13px] text-[#5f5e59]">{[...(cat.primary_skills || []), ...(cat.secondary_skills || [])].join(' · ')}</p>
                    </div>
                    <button type="button" onClick={() => handleDelete('skill_categories', cat.id)} className="rounded-full border border-[#e7e5df] px-3.5 py-1.5 text-[12px] text-red-700 hover:bg-red-50">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'inquiries' && (
            <div className="space-y-4 rounded-[26px] border border-[#e7e5df] bg-white p-8">
              <h1 className="font-editorial text-[38px] leading-none text-[#111110]">Contact inquiries</h1>
              {inquiries.length === 0 ? (
                <p className="rounded-2xl bg-[#fafaf8] p-6 text-[14px] text-[#5f5e59]">No messages yet.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="rounded-2xl border border-[#e7e5df] bg-[#fafaf8] p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[14.5px] font-semibold text-[#111110]">{inq.name || 'Visitor'} · {inq.email}</p>
                        <button type="button" onClick={() => handleDelete('contact_inquiries', inq.id)} className="text-[12px] text-red-700 hover:underline">Delete</button>
                      </div>
                      <p className="mt-1 text-[13px] font-medium text-[#5f5e59]">{inq.subject}</p>
                      <p className="mt-2 text-[14px] text-[#111110]">{inq.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
