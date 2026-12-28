'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Database,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  GraduationCap,
  HelpCircle,
  Inbox,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import BlogCoverVisual from './BlogCoverVisual';
import {
  DeleteConfirmModal,
  MultiImageManager,
  RichTextEditor,
  getTechBadgeStyle,
} from './AdminHelpers';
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
  | 'services'
  | 'blog_posts'
  | 'testimonials'
  | 'skill_categories'
  | 'education'
  | 'research_items'
  | 'faqs'
  | 'inquiries';

type NavGroup = {
  heading: string;
  items: { key: TabKey; label: string; icon: any; countKey?: keyof PortfolioPayload | 'inquiries' }[];
};

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Workspace',
    items: [{ key: 'overview', label: 'Overview', icon: LayoutDashboard }],
  },
  {
    heading: 'Site Content',
    items: [
      { key: 'settings', label: 'Hero & Profile', icon: Settings },
      { key: 'projects', label: 'Projects', icon: FolderKanban, countKey: 'projects' },
      { key: 'services', label: 'Services', icon: Layers, countKey: 'services' },
      { key: 'blog_posts', label: 'Blog Posts', icon: FileText, countKey: 'blog_posts' },
    ],
  },
  {
    heading: 'Background & Proof',
    items: [
      { key: 'experiences', label: 'Experience', icon: Briefcase, countKey: 'experiences' },
      { key: 'skill_categories', label: 'Skills', icon: Wrench, countKey: 'skill_categories' },
      { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, countKey: 'testimonials' },
      { key: 'education', label: 'Education', icon: GraduationCap, countKey: 'education' },
      { key: 'research_items', label: 'Research', icon: BookOpen, countKey: 'research_items' },
      { key: 'faqs', label: 'FAQs', icon: HelpCircle, countKey: 'faqs' },
    ],
  },
  {
    heading: 'Inbox',
    items: [{ key: 'inquiries', label: 'Inquiries', icon: Inbox, countKey: 'inquiries' }],
  },
];

const TAB_META: Record<TabKey, { title: string; subtitle: string; creatable?: boolean; createLabel?: string }> = {
  overview: { title: 'Overview', subtitle: 'Live database metrics, quick actions, and recent activity.' },
  settings: { title: 'Hero & Profile', subtitle: 'Edit headlines, portrait, side cards, contact links, and footer bio.' },
  projects: { title: 'Projects', subtitle: 'Manage portfolio case studies, featured cards, and open-source tools.', creatable: true, createLabel: 'New Project' },
  services: { title: 'Services', subtitle: 'Manage expertise cards displayed in the bento grid.', creatable: true, createLabel: 'New Service' },
  blog_posts: { title: 'Blog Posts', subtitle: 'Write, edit, publish, and organize engineering notes.', creatable: true, createLabel: 'New Post' },
  experiences: { title: 'Experience', subtitle: 'Update career timeline, roles, responsibilities, and products.', creatable: true, createLabel: 'New Role' },
  skill_categories: { title: 'Skills', subtitle: 'Manage grouped technical skill categories and pills.', creatable: true, createLabel: 'New Category' },
  testimonials: { title: 'Testimonials', subtitle: 'Curate client and collaborator quotes.', creatable: true, createLabel: 'New Testimonial' },
  education: { title: 'Education', subtitle: 'Update academic credentials and coursework.', creatable: true, createLabel: 'New Education' },
  research_items: { title: 'Research', subtitle: 'Manage applied AI research focus areas.', creatable: true, createLabel: 'New Research Item' },
  faqs: { title: 'FAQs', subtitle: 'Manage frequently asked questions shown on the About page.', creatable: true, createLabel: 'New FAQ' },
  inquiries: { title: 'Inquiries', subtitle: 'Review and respond to messages submitted through your contact form.' },
};

const EMPTY_TEMPLATES: Record<string, Record<string, any>> = {
  projects: {
    title: '',
    slug: '',
    problem_headline: '',
    tagline: '',
    project_type: 'Client platform',
    client_name: '',
    industry: '',
    category: 'Full-Stack',
    role: 'Junior Software Developer (Contributor)',
    date_range: '2026',
    status: 'Live',
    impact_summary: '',
    live_url: '',
    github_url: '',
    cover_image_url: '',
    tech_stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Supabase'],
    highlights: [],
    case_study: { in_short: '', challenge: '', solution: '' },
    featured_on_home: true,
    is_open_source: false,
    is_ai_featured: false,
    display_order: 1,
  },
  services: {
    title: '',
    description: '',
    layout_tier: 'third',
    illustration_type: 'fullstack',
    proof_links: [],
    display_order: 1,
  },
  blog_posts: {
    title: '',
    slug: '',
    category: 'Engineering',
    excerpt: '',
    content: '',
    cover_image_url: '',
    published_at: new Date().toISOString().slice(0, 10),
    read_time_minutes: 5,
    is_published: true,
    featured_on_home: true,
    display_order: 1,
  },
  experiences: {
    job_title: '',
    company_name: '',
    company_type: 'Software Engineering',
    location: 'Dhaka, Bangladesh',
    work_mode: 'Remote',
    start_date: '2025',
    end_date: 'Present',
    is_current: false,
    summary: '',
    scope_tags: [],
    responsibilities: [],
    linked_products: [],
    display_order: 1,
  },
  skill_categories: {
    name: '',
    primary_skills: [],
    secondary_skills: [],
    display_order: 1,
  },
  testimonials: {
    author_name: '',
    initials: '',
    relationship: 'Client',
    role_title: '',
    company_name: '',
    highlight_quote: '',
    full_quote: '',
    source_url: '',
    linked_project_slug: '',
    display_order: 1,
  },
  education: {
    degree: '',
    institution: '',
    dates: '',
    grade: '',
    details: '',
    display_order: 1,
  },
  research_items: {
    title: '',
    description: '',
    item_type: 'interest',
    display_order: 1,
  },
  faqs: {
    question: '',
    answer: '',
    display_order: 1,
  },
};

function toSlug(s: string) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function arrToCsv(val: any): string {
  return Array.isArray(val) ? val.join(', ') : String(val || '');
}

function csvToArr(val: string): string[] {
  return val
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}

function arrToLines(val: any): string {
  return Array.isArray(val) ? val.join('\n') : String(val || '');
}

function linesToArr(val: string): string[] {
  return val
    .split('\n')
    .map((x) => x.trim())
    .filter(Boolean);
}

export default function AdminDashboardClient() {
  const [token, setToken] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [email, setEmail] = useState('ridoy101090@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<TabKey>('overview');
  const [projectFilter, setProjectFilter] = useState<'active' | 'archived'>('active');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [portfolio, setPortfolio] = useState<PortfolioPayload>(DEFAULT_PORTFOLIO);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [apiConnected, setApiConnected] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<{ msg: string; kind: 'ok' | 'err' } | null>(null);

  // Settings form
  const [settingsForm, setSettingsForm] = useState<Record<string, any>>(DEFAULT_PORTFOLIO.site_settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Generic Dedicated Full-Page Create/Edit Editor + Custom Delete Modal
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCollection, setDrawerCollection] = useState<string>('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Record<string, any>>({});
  const [savingDraft, setSavingDraft] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ collection: string; id: string; label: string } | null>(null);
  const [deletingItem, setDeletingItem] = useState(false);

  const notify = (msg: string, kind: 'ok' | 'err' = 'ok') => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 3000);
  };

  const supaHeaders = useCallback(
    (authToken: string) => ({
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${authToken || SUPABASE_ANON_KEY}`,
    }),
    [],
  );

  const refreshSupabaseSession = useCallback(async (): Promise<string> => {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return '';
    const rt = window.localStorage.getItem('irfan_admin_refresh_token') || '';
    if (!rt) return '';
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({ refresh_token: rt }),
      });
      if (!res.ok) return '';
      const data = await res.json().catch(() => ({}));
      if (!data.access_token) return '';
      window.localStorage.setItem('irfan_admin_token', data.access_token);
      if (data.refresh_token) {
        window.localStorage.setItem('irfan_admin_refresh_token', data.refresh_token);
      }
      setToken(data.access_token);
      return data.access_token as string;
    } catch {
      return '';
    }
  }, []);

  const clearAuthSession = useCallback((expiredMsg?: string) => {
    window.localStorage.removeItem('irfan_admin_token');
    window.localStorage.removeItem('irfan_admin_refresh_token');
    window.localStorage.removeItem('irfan_admin_email');
    setToken('');
    setUserEmail('');
    if (expiredMsg) setLoginError(expiredMsg);
  }, []);

  const loadData = useCallback(
    async (authToken: string) => {
      setRefreshing(true);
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
          setRefreshing(false);
          return;
        } catch {
          setApiConnected(false);
        }
      }

      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        try {
          let activeToken = authToken;
          // If an auth token exists, verify it isn't expired (prevents silent 401 empty dashboard!)
          const probe = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?select=*&id=eq.1`, {
            headers: supaHeaders(activeToken),
            cache: 'no-store',
          });
          if (probe.status === 401 && activeToken) {
            const renewed = await refreshSupabaseSession();
            if (renewed) {
              activeToken = renewed;
            } else {
              activeToken = '';
              clearAuthSession('Your session expired. Please sign in again to manage your site.');
            }
          }

          const fetchTbl = async (tbl: string, q = 'select=*&order=display_order.asc') => {
            const r = await fetch(`${SUPABASE_URL}/rest/v1/${tbl}?${q}`, {
              headers: supaHeaders(activeToken),
              cache: 'no-store',
            });
            return r.ok ? r.json() : null;
          };
          const [
            settingsRows,
            hero_stats,
            projects,
            impact_metrics,
            experiences,
            education,
            services,
            approaches,
            skill_categories,
            testimonials,
            blog_posts,
            research_items,
            faqs,
            inqs,
          ] = await Promise.all([
            fetchTbl('site_settings', 'select=*&id=eq.1'),
            fetchTbl('hero_stats'),
            fetchTbl('projects'),
            fetchTbl('impact_metrics'),
            fetchTbl('experiences'),
            fetchTbl('education'),
            fetchTbl('services'),
            fetchTbl('approaches'),
            fetchTbl('skill_categories'),
            fetchTbl('testimonials'),
            fetchTbl('blog_posts'),
            fetchTbl('research_items'),
            fetchTbl('faqs'),
            activeToken ? fetchTbl('contact_inquiries', 'select=*&order=created_at.desc') : Promise.resolve([]),
          ]);

          if (settingsRows && settingsRows[0]) {
            setPortfolio({
              mode: 'supabase',
              site_settings: settingsRows[0],
              hero_stats: hero_stats || [],
              projects: projects || [],
              impact_metrics: impact_metrics || [],
              experiences: experiences || [],
              education: education || [],
              services: services || [],
              approaches: approaches || [],
              skill_categories: skill_categories || [],
              testimonials: testimonials || [],
              blog_posts: blog_posts || [],
              research_items: research_items || [],
              faqs: faqs || [],
            });
            setSettingsForm(settingsRows[0]);
            if (Array.isArray(inqs)) setInquiries(inqs);
            setApiConnected(true);
          }
        } catch {
          setApiConnected(false);
        }
      }
      setRefreshing(false);
    },
    [supaHeaders, refreshSupabaseSession, clearAuthSession],
  );

  useEffect(() => {
    const saved = window.localStorage.getItem('irfan_admin_token') || '';
    const savedEmail = window.localStorage.getItem('irfan_admin_email') || '';
    if (saved) {
      setToken(saved);
      setUserEmail(savedEmail || 'Admin');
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
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.token) {
          setLoginError(data.message || 'Invalid credentials');
          setLoading(false);
          return;
        }
        window.localStorage.setItem('irfan_admin_token', data.token);
        window.localStorage.setItem('irfan_admin_email', email);
        setToken(data.token);
        setUserEmail(email);
        await loadData(data.token);
      } else if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.access_token) {
          setLoginError(
            data.error_description ||
              data.msg ||
              'Invalid login credentials. Create your admin user in Supabase Dashboard -> Authentication -> Users.',
          );
          setLoading(false);
          return;
        }
        window.localStorage.setItem('irfan_admin_token', data.access_token);
        if (data.refresh_token) {
          window.localStorage.setItem('irfan_admin_refresh_token', data.refresh_token);
        }
        window.localStorage.setItem('irfan_admin_email', data.user?.email || email);
        setToken(data.access_token);
        setUserEmail(data.user?.email || email);
        await loadData(data.access_token);
      }
    } catch {
      setLoginError('Unable to reach authentication server.');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    clearAuthSession();
  };

  const supaMutate = async (path: string, method: 'POST' | 'PATCH' | 'DELETE', body?: any) => {
    let activeToken = token;
    const doReq = (t: string) =>
      fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
        method,
        headers:
          method === 'DELETE'
            ? supaHeaders(t)
            : { ...supaHeaders(t), Prefer: 'return=representation' },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });

    let res = await doReq(activeToken);
    if (res.status === 401) {
      const renewed = await refreshSupabaseSession();
      if (renewed) {
        activeToken = renewed;
        res = await doReq(activeToken);
      } else {
        clearAuthSession('Your session expired. Please sign in again.');
        throw new Error('Session expired');
      }
    }
    return res;
  };

  const handleSaveSettings = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setSavingSettings(true);
    try {
      const payload: Record<string, any> = { ...settingsForm, updated_at: new Date().toISOString() };
      delete payload.id;
      const res = USE_NEST
        ? await fetch(`${API_BASE_URL}/settings`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify(settingsForm),
          })
        : await supaMutate('site_settings?id=eq.1', 'PATCH', payload);
      if (!res.ok) throw new Error(await res.text());
      notify('Hero & profile settings saved.');
      fetch('/api/revalidate', { method: 'POST' }).catch(() => {});
      await loadData(token);
    } catch {
      notify('Failed to save settings. Your session may have expired.', 'err');
    }
    setSavingSettings(false);
  };

  const openCreateDrawer = (collection: string) => {
    const existingList = (portfolio as any)[collection] || [];
    setDrawerCollection(collection);
    setEditingId(null);
    setDraft({
      ...structuredClone(EMPTY_TEMPLATES[collection] || {}),
      display_order: existingList.length + 1,
    });
    setDrawerOpen(true);
  };

  const openEditDrawer = (collection: string, item: Record<string, any>) => {
    setDrawerCollection(collection);
    setEditingId(item.id);
    setDraft(structuredClone(item));
    setDrawerOpen(true);
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingDraft(true);
    try {
      const payload: Record<string, any> = { ...draft };
      delete payload.id;
      delete payload.created_at;

      if (drawerCollection === 'projects') {
        payload.slug = payload.slug || toSlug(payload.title);
        payload.tagline = payload.tagline || String(payload.problem_headline || '').slice(0, 90);
        payload.updated_at = new Date().toISOString();
      }
      if (drawerCollection === 'blog_posts') {
        payload.slug = payload.slug || toSlug(payload.title);
      }
      if (drawerCollection === 'testimonials' && !payload.initials) {
        payload.initials = String(payload.author_name || '')
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
      }

      let res: Response;
      if (editingId) {
        res = USE_NEST
          ? await fetch(`${API_BASE_URL}/${drawerCollection}/${editingId}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
              body: JSON.stringify(payload),
            })
          : await supaMutate(`${drawerCollection}?id=eq.${encodeURIComponent(editingId)}`, 'PATCH', payload);
      } else {
        res = USE_NEST
          ? await fetch(`${API_BASE_URL}/${drawerCollection}`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
              body: JSON.stringify(payload),
            })
          : await supaMutate(drawerCollection, 'POST', payload);
      }

      if (!res.ok) throw new Error(await res.text());
      setDrawerOpen(false);
      notify(editingId ? 'Changes saved live.' : 'New item created.');
      fetch('/api/revalidate', { method: 'POST' }).catch(() => {});
      await loadData(token);
    } catch (err: any) {
      notify(err?.message?.slice(0, 90) || 'Save failed. Check required fields.', 'err');
    }
    setSavingDraft(false);
  };

  const handleDelete = (collection: string, id: string, label?: string) => {
    setDeleteTarget({ collection, id, label: label || 'this item' });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeletingItem(true);
    try {
      const res = USE_NEST
        ? await fetch(`${API_BASE_URL}/${deleteTarget.collection}/${deleteTarget.id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
          })
        : await supaMutate(`${deleteTarget.collection}?id=eq.${encodeURIComponent(deleteTarget.id)}`, 'DELETE');
      if (!res.ok) throw new Error('Delete failed');
      setDeleteTarget(null);
      notify('Deleted from database.');
      fetch('/api/revalidate', { method: 'POST' }).catch(() => {});
      await loadData(token);
    } catch {
      notify('Could not delete item.', 'err');
    }
    setDeletingItem(false);
  };

  const handleUpdateInquiryStatus = async (id: string, status: string) => {
    try {
      const res = USE_NEST
        ? await fetch(`${API_BASE_URL}/contact_inquiries/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({ status }),
          })
        : await supaMutate(`contact_inquiries?id=eq.${encodeURIComponent(id)}`, 'PATCH', { status });
      if (!res.ok) throw new Error('Update failed');
      notify(`Marked as ${status}.`);
      await loadData(token);
    } catch {
      notify('Failed to update status.', 'err');
    }
  };

  const activeProjects = useMemo(
    () => portfolio.projects.filter((p) => p.status !== 'Archived'),
    [portfolio.projects],
  );
  const archivedProjects = useMemo(
    () => portfolio.projects.filter((p) => p.status === 'Archived'),
    [portfolio.projects],
  );

  const getCount = (countKey?: keyof PortfolioPayload | 'inquiries') => {
    if (!countKey) return null;
    if (countKey === 'inquiries') return inquiries.length;
    if (countKey === 'projects') return activeProjects.length;
    const val = portfolio[countKey];
    return Array.isArray(val) ? val.length : null;
  };

  const unreadCount = useMemo(
    () => inquiries.filter((i) => i.status === 'new' || !i.status).length,
    [inquiries],
  );

  const q = searchQuery.trim().toLowerCase();

  const filteredList = (list: any[]) => {
    if (!q) return list;
    return list.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
  };

  // === LOGIN SCREEN (Fresh Minimalist Centered Editorial Portal) ===
  if (!token) {
    return (
      <div
        className="flex min-h-screen w-full flex-col items-center justify-center bg-[#fafaf8] px-5 py-10"
        style={{
          backgroundImage:
            'radial-gradient(rgba(17,17,16,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      >
        <div className="w-full max-w-[440px]">
          <div className="mb-8 flex justify-center">
            <Link href="/" className="transition-opacity hover:opacity-80">
              <BrandLogo layout="stacked" />
            </Link>
          </div>

          <div className="rounded-[30px] border border-[#e3e0d8] bg-white p-8 shadow-[0_2px_6px_rgba(17,17,16,0.04),0_26px_54px_-22px_rgba(17,17,16,0.16)] sm:p-10">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5f5e59]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Admin Portal
              </span>
              <h1 className="font-editorial mt-4 text-[42px] leading-none text-[#111110]">
                Sign in to <span className="italic">Studio</span>
              </h1>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#6a6861]">
                Manage projects, case studies, images, blog notes, and profile settings.
              </p>
            </div>

            <form onSubmit={handleLogin} className="mt-7 space-y-4">
              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#3b3a36]">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e8c84]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ridoy101090@gmail.com"
                    className="w-full rounded-xl border border-[#dfdcd3] bg-[#fafaf8] py-3 pl-10 pr-4 text-[14px] text-[#111110] outline-none transition-all focus:border-[#111110] focus:bg-white focus:ring-4 focus:ring-[#111110]/5"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-semibold text-[#3b3a36]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e8c84]" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-[#dfdcd3] bg-[#fafaf8] py-3 pl-10 pr-11 text-[14px] text-[#111110] outline-none transition-all focus:border-[#111110] focus:bg-white focus:ring-4 focus:ring-[#111110]/5"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#7c7a72] transition-colors hover:text-[#111110]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[12.5px] leading-snug text-rose-700">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111110] px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_14px_26px_-12px_rgba(17,17,16,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#2a2a28] disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Sign in'}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-[#f0eee8] pt-5 text-[12px] text-[#8e8c84]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                Supabase Auth
              </span>
              <Link href="/" className="inline-flex items-center gap-1 font-semibold text-[#111110] hover:underline">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to site
              </Link>
            </div>
          </div>

          <p className="mt-6 text-center text-[11.5px] text-[#8e8c84]">
            irfanhasan.xyz · {activeProjects.length} live projects · {portfolio.blog_posts.length} posts
          </p>
        </div>
      </div>
    );
  }

  const activeMeta = TAB_META[tab];

  return (
    <div className="flex min-h-screen w-full bg-[#f6f5f1] text-[#111110]">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-[70] inline-flex items-center gap-2 rounded-full px-5 py-3 text-[13px] font-medium shadow-xl ${
            toast.kind === 'err' ? 'bg-red-700 text-white' : 'bg-[#111110] text-white'
          }`}
        >
          {toast.kind === 'ok' && <Check className="h-4 w-4 text-[#d9f99d]" />}
          {toast.msg}
        </div>
      )}

      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px] lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      )}

      {/* === FIXED FULL-HEIGHT LEFT SIDEBAR === */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] shrink-0 flex-col border-r border-[#e5e3dc] bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#eceae3] px-5">
          <Link href="/" className="flex items-center gap-2">
            <BrandLogo layout="inline" />
            <span className="rounded-md bg-[#f0fdfa] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0f766e]">
              CMS
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="rounded-lg p-1.5 text-[#5f5e59] hover:bg-[#f2f1ed] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading} className="mb-5">
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-[#9c9a92]">
                {group.heading}
              </p>
              <div className="space-y-0.5">
                {group.items.map(({ key, label, icon: Icon, countKey }) => {
                  const active = tab === key;
                  const count = getCount(countKey);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        setTab(key);
                        setSearchQuery('');
                        setMobileNavOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors ${
                        active
                          ? 'bg-[#111110] text-white'
                          : 'text-[#4c4b46] hover:bg-[#f4f3ef] hover:text-[#111110]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        {label}
                      </span>
                      {count !== null && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            key === 'inquiries' && unreadCount > 0
                              ? active
                                ? 'bg-[#d9f99d] text-[#111110]'
                                : 'bg-[#111110] text-white'
                              : active
                                ? 'bg-white/15 text-white'
                                : 'bg-[#f2f1ed] text-[#5f5e59]'
                          }`}
                        >
                          {key === 'inquiries' && unreadCount > 0 ? unreadCount : count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#eceae3] p-4">
          <div className="mb-3 flex items-center gap-2.5 rounded-xl bg-[#fafaf8] px-3 py-2.5">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                apiConnected ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-[#111110]">
                {userEmail || 'Admin'}
              </p>
              <p className="truncate text-[11px] text-[#78766e]">
                {apiConnected ? `Live · ${portfolio.mode}` : 'Reconnecting...'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#e5e3dc] px-3 py-2 text-[12.5px] font-medium text-red-700 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </aside>

      {/* === RIGHT FULL-WIDTH CONTENT SHELL === */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* STICKY FULL-WIDTH TOP BAR */}
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-4 border-b border-[#e5e3dc] bg-white/95 px-5 backdrop-blur-md lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg border border-[#e5e3dc] p-2 text-[#111110] hover:bg-[#f4f3ef] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[13px] text-[#8e8c84]">
                <span className="hidden sm:inline">Admin</span>
                <span className="hidden sm:inline">/</span>
                <span className="truncate font-semibold text-[#111110]">{activeMeta.title}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Search Box on List Tabs */}
            {tab !== 'overview' && tab !== 'settings' && (
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8e8c84]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${activeMeta.title.toLowerCase()}...`}
                  className="w-56 rounded-full border border-[#e5e3dc] bg-[#fafaf8] py-1.5 pl-8 pr-3.5 text-[12.5px] outline-none transition-colors focus:border-[#111110] focus:bg-white"
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => loadData(token)}
              title="Refresh data"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#e5e3dc] bg-white text-[#5f5e59] hover:border-[#111110] hover:text-[#111110]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            </button>

            <a
              href="https://irfanhasan.xyz"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-white px-4 py-1.5 text-[12.5px] font-medium text-[#111110] transition-colors hover:border-[#111110] sm:inline-flex"
            >
              Live site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {activeMeta.creatable && (
              <button
                type="button"
                onClick={() => openCreateDrawer(tab)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#2a2a28]"
              >
                <Plus className="h-3.5 w-3.5" />
                {activeMeta.createLabel}
              </button>
            )}

            {tab === 'settings' && (
              <button
                type="button"
                onClick={() => handleSaveSettings()}
                disabled={savingSettings}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-4 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#2a2a28] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {savingSettings ? 'Saving...' : 'Save changes'}
              </button>
            )}
          </div>
        </header>

        {/* FULL-WIDTH WORKSPACE BODY */}
        <main className="flex-1 px-5 py-7 lg:px-8">
          {/* Page Header */}
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-editorial text-[40px] leading-none text-[#111110] md:text-[46px]">
                {activeMeta.title}
              </h1>
              <p className="mt-1.5 text-[14px] text-[#5f5e59]">{activeMeta.subtitle}</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e3dc] bg-white px-3.5 py-1.5 text-[12px] text-[#5f5e59]">
              <Database className="h-3.5 w-3.5 text-emerald-600" />
              Supabase PostgreSQL · irfan-portfolio
            </div>
          </div>

          {/* === OVERVIEW TAB === */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {/* 5 Full-Width KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                {[
                  { label: 'Projects', value: activeProjects.length, sub: `${activeProjects.filter((p) => p.featured_on_home).length} featured · ${archivedProjects.length} archived`, icon: FolderKanban, target: 'projects' as TabKey },
                  { label: 'Blog Posts', value: portfolio.blog_posts.length, sub: `${portfolio.blog_posts.filter((b) => b.is_published !== false).length} published`, icon: FileText, target: 'blog_posts' as TabKey },
                  { label: 'Experience', value: portfolio.experiences.length, sub: 'Career roles', icon: Briefcase, target: 'experiences' as TabKey },
                  { label: 'Testimonials', value: portfolio.testimonials.length, sub: 'Client quotes', icon: Award, target: 'testimonials' as TabKey },
                  { label: 'Inquiries', value: inquiries.length, sub: `${unreadCount} unread`, icon: Inbox, target: 'inquiries' as TabKey },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <button
                      key={kpi.label}
                      type="button"
                      onClick={() => setTab(kpi.target)}
                      className="group rounded-2xl border border-[#e5e3dc] bg-white p-5 text-left transition-all hover:border-[#111110]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[12.5px] font-medium text-[#5f5e59]">{kpi.label}</span>
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f5f4f0] text-[#111110] group-hover:bg-[#111110] group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="font-editorial mt-3 text-[44px] leading-none text-[#111110]">
                        {kpi.value}
                      </p>
                      <p className="mt-1.5 text-[12px] text-[#8e8c84]">{kpi.sub}</p>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Bar */}
              <div className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-[#e5e3dc] bg-white p-4">
                <span className="mr-2 text-[12.5px] font-semibold text-[#5f5e59]">Quick actions:</span>
                <button
                  type="button"
                  onClick={() => setTab('settings')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-[#fafaf8] px-4 py-2 text-[12.5px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Hero &amp; Bio
                </button>
                <button
                  type="button"
                  onClick={() => openCreateDrawer('projects')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-4 py-2 text-[12.5px] font-medium text-white hover:bg-[#2a2a28]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
                <button
                  type="button"
                  onClick={() => openCreateDrawer('blog_posts')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-[#fafaf8] px-4 py-2 text-[12.5px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Write Blog Post
                </button>
                <button
                  type="button"
                  onClick={() => setTab('inquiries')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-[#fafaf8] px-4 py-2 text-[12.5px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  <Inbox className="h-3.5 w-3.5" />
                  View Inquiries
                </button>
              </div>

              {/* 2-Column Live Tables */}
              <div className="grid gap-6 xl:grid-cols-3">
                {/* Recent Projects */}
                <div className="overflow-hidden rounded-2xl border border-[#e5e3dc] bg-white xl:col-span-2">
                  <div className="flex items-center justify-between border-b border-[#eceae3] px-6 py-4">
                    <h2 className="text-[15px] font-semibold text-[#111110]">Recent Projects</h2>
                    <button
                      type="button"
                      onClick={() => setTab('projects')}
                      className="text-[12.5px] font-medium text-[#5f5e59] hover:text-[#111110]"
                    >
                      Manage all
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13.5px]">
                      <thead className="border-b border-[#eceae3] bg-[#fafaf8] text-[11.5px] uppercase tracking-wider text-[#8e8c84]">
                        <tr>
                          <th className="px-6 py-3 font-medium">Project</th>
                          <th className="px-4 py-3 font-medium">Type</th>
                          <th className="px-4 py-3 font-medium">Status</th>
                          <th className="px-6 py-3 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#f2f0ea]">
                        {activeProjects.slice(0, 7).map((p) => (
                          <tr key={p.id} className="hover:bg-[#fafaf8]">
                            <td className="px-6 py-3.5">
                              <div className="flex items-center gap-3.5">
                                <div className="h-10 w-16 shrink-0 overflow-hidden rounded-lg border border-[#e5e3dc] bg-[#f6f5f1]">
                                  {p.cover_image_url ? (
                                    <img
                                      src={p.cover_image_url}
                                      alt={p.title}
                                      className="h-full w-full object-cover object-top"
                                    />
                                  ) : (
                                    <div className="flex h-full w-full items-center justify-center text-[9px] text-[#9c9a92]">
                                      No img
                                    </div>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <p className="truncate font-semibold text-[#111110]">{p.title}</p>
                                  <p className="truncate text-[12px] text-[#8e8c84]">{p.slug}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11.5px] text-[#5f5e59]">
                                {p.project_type}
                              </span>
                            </td>
                            <td className="px-4 py-3.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11.5px] font-medium text-emerald-700">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                {p.status || 'Live'}
                              </span>
                            </td>
                            <td className="px-6 py-3.5 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  title="Edit project"
                                  aria-label="Edit project"
                                  onClick={() => openEditDrawer('projects', p)}
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#f5f4f0]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <Link
                                  href={`/projects/${p.slug}`}
                                  target="_blank"
                                  title="View project"
                                  aria-label="View project"
                                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#5f5e59] transition-colors hover:border-[#111110] hover:text-[#111110]"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Database Health & Recent Inquiries */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="text-[15px] font-semibold text-[#111110]">Latest Inquiries</h2>
                    {inquiries.length === 0 ? (
                      <p className="mt-3 rounded-xl bg-[#fafaf8] p-4 text-[13px] text-[#78766e]">
                        No new messages yet. Submissions from irfanhasan.xyz/contact appear here in real time.
                      </p>
                    ) : (
                      <div className="mt-3 space-y-2.5">
                        {inquiries.slice(0, 4).map((inq) => (
                          <div key={inq.id} className="rounded-xl border border-[#eceae3] bg-[#fafaf8] p-3.5">
                            <p className="text-[13px] font-semibold text-[#111110]">{inq.name || inq.email}</p>
                            <p className="truncate text-[12px] text-[#5f5e59]">{inq.subject}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="text-[15px] font-semibold text-[#111110]">Supabase Tables</h2>
                    <div className="mt-3 grid grid-cols-2 gap-2.5 text-[12.5px]">
                      {[
                        ['Services', portfolio.services.length],
                        ['Skills', portfolio.skill_categories.length],
                        ['Education', portfolio.education.length],
                        ['Research', portfolio.research_items.length],
                        ['FAQs', portfolio.faqs.length],
                        ['Hero Stats', portfolio.hero_stats.length],
                      ].map(([name, cnt]) => (
                        <div key={String(name)} className="flex items-center justify-between rounded-xl bg-[#fafaf8] px-3 py-2">
                          <span className="text-[#5f5e59]">{name}</span>
                          <span className="font-semibold text-[#111110]">{cnt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* === SETTINGS / HERO & PROFILE TAB === */}
          {tab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="grid gap-6 xl:grid-cols-3">
                <div className="space-y-6 xl:col-span-2">
                  {/* Identity & Hero Headline */}
                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="mb-4 text-[15px] font-semibold text-[#111110]">Identity &amp; Hero Headline</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ['owner_name', 'Full Name'],
                        ['brand_name', 'Header Wordmark'],
                        ['role_headline', 'Role Headline'],
                        ['hero_title_line1', 'Hero Title Line 1'],
                        ['hero_title_line2', 'Hero Title Line 2 (Italic)'],
                        ['hero_badge_text', 'Rotating Badge Text'],
                      ].map(([k, l]) => (
                        <div key={k}>
                          <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">{l}</label>
                          <input
                            type="text"
                            value={settingsForm[k] || ''}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [k]: e.target.value }))}
                            className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110] focus:bg-white"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">Hero Subtitle</label>
                      <textarea
                        rows={3}
                        value={settingsForm.hero_subtitle || ''}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, hero_subtitle: e.target.value }))}
                        className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110] focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Floating Side Cards */}
                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="mb-4 text-[15px] font-semibold text-[#111110]">Hero Floating Side Cards &amp; Captions</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ['hero_left_card_title', 'Left Card Title'],
                        ['hero_left_card_subtitle', 'Left Card Subtitle'],
                        ['hero_right_card_title', 'Right Card Title'],
                        ['hero_right_card_subtitle', 'Right Card Subtitle'],
                        ['hero_social_proof', 'Bottom-Left Social Proof'],
                        ['hero_bottom_tagline', 'Bottom-Right Tagline'],
                      ].map(([k, l]) => (
                        <div key={k}>
                          <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">{l}</label>
                          <input
                            type="text"
                            value={settingsForm[k] || ''}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [k]: e.target.value }))}
                            className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110] focus:bg-white"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact & Social */}
                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="mb-4 text-[15px] font-semibold text-[#111110]">Contact, Location &amp; Social Links</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {[
                        ['email', 'Email'],
                        ['phone', 'Phone'],
                        ['whatsapp', 'WhatsApp'],
                        ['location', 'Location'],
                        ['availability_text', 'Availability Text'],
                        ['cv_url', 'CV / Resume URL'],
                        ['linkedin_url', 'LinkedIn URL'],
                        ['github_url', 'GitHub URL'],
                      ].map(([k, l]) => (
                        <div key={k}>
                          <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">{l}</label>
                          <input
                            type="text"
                            value={settingsForm[k] || ''}
                            onChange={(e) => setSettingsForm((p) => ({ ...p, [k]: e.target.value }))}
                            className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110] focus:bg-white"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-4">
                      <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">Footer Bio</label>
                      <textarea
                        rows={2}
                        value={settingsForm.footer_bio || ''}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, footer_bio: e.target.value }))}
                        className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#111110] focus:bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Portrait Preview Side Card */}
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <h2 className="text-[15px] font-semibold text-[#111110]">Hero Portrait Preview</h2>
                    <div className="mt-4 flex aspect-square items-end justify-center overflow-hidden rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-4">
                      <img
                        src={settingsForm.portrait_url || '/images/irfan-portrait.png'}
                        alt="Portrait preview"
                        className="max-h-full w-auto object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="mt-4">
                      <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">Portrait URL</label>
                      <input
                        type="text"
                        value={settingsForm.portrait_url || ''}
                        onChange={(e) => setSettingsForm((p) => ({ ...p, portrait_url: e.target.value }))}
                        className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2 text-[13px] outline-none focus:border-[#111110]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={savingSettings}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white hover:bg-[#2a2a28] disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" />
                      {savingSettings ? 'Saving...' : 'Save all changes'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}

          {/* === PROJECTS CARD GRID (Active/Archived toggle + real thumbnails + icon-only actions) === */}
          {tab === 'projects' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#e3e0d8] bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setProjectFilter('active')}
                    className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                      projectFilter === 'active'
                        ? 'bg-[#111110] text-white'
                        : 'text-[#5f5e59] hover:text-[#111110]'
                    }`}
                  >
                    Live Projects ({activeProjects.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setProjectFilter('archived')}
                    className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                      projectFilter === 'archived'
                        ? 'bg-[#111110] text-white'
                        : 'text-[#5f5e59] hover:text-[#111110]'
                    }`}
                  >
                    Archived ({archivedProjects.length})
                  </button>
                </div>
                <p className="text-[12px] text-[#7c7a72]">
                  Showing {projectFilter === 'active' ? activeProjects.length : archivedProjects.length} projects from Supabase
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredList(projectFilter === 'active' ? activeProjects : archivedProjects).map((p) => (
                  <article
                    key={p.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e3dc] bg-white transition-all hover:border-[#d2cfc6] hover:shadow-[0_18px_40px_-28px_rgba(17,17,16,0.2)]"
                  >
                    <div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#eceae3] bg-[#f6f5f1]">
                        {p.cover_image_url ? (
                          <img
                            src={p.cover_image_url}
                            alt={`${p.title} cover`}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[12px] text-[#9c9a92]">
                            No cover image
                          </div>
                        )}
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1">
                        {p.featured_on_home && (
                          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#2d4a1e] shadow-xs backdrop-blur-sm">
                            Home
                          </span>
                        )}
                        {p.is_open_source && (
                          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-sky-700 shadow-xs backdrop-blur-sm">
                            OSS
                          </span>
                        )}
                        {p.is_ai_featured && (
                          <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-violet-700 shadow-xs backdrop-blur-sm">
                            AI
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
                          {p.project_type}
                        </span>
                        <span className="text-[11.5px] text-[#8e8c84]">{p.date_range}</span>
                      </div>

                      <h3 className="mt-3 text-[17px] font-semibold leading-snug text-[#111110]">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5f5e59]">
                        {p.problem_headline}
                      </p>

                      {p.impact_summary && (
                        <p className="mt-3 rounded-xl bg-[#fafaf8] px-3 py-2 text-[11.5px] font-medium text-[#111110]">
                          {p.impact_summary}
                        </p>
                      )}

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {(p.tech_stack || []).slice(0, 4).map((t: string) => (
                          <span
                            key={t}
                            className={`rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${getTechBadgeStyle(t)}`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#f0eee8] px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {p.status || 'Live'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/projects/${p.slug}`}
                        target="_blank"
                        title="View case study"
                        aria-label="View case study"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#5f5e59] transition-colors hover:border-[#111110] hover:text-[#111110]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        title="Edit project"
                        aria-label="Edit project"
                        onClick={() => openEditDrawer('projects', p)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#f5f4f0]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete project"
                        aria-label="Delete project"
                        onClick={() => handleDelete('projects', p.id, p.title)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-red-700 transition-colors hover:border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
              </div>
            </div>
          )}

          {/* === BLOG POSTS CARD GRID (4 cards per row on desktop + cover diagrams + View icon) === */}
          {tab === 'blog_posts' && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredList(portfolio.blog_posts).map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e3dc] bg-white transition-all hover:border-[#d2cfc6] hover:shadow-[0_18px_40px_-28px_rgba(17,17,16,0.2)]"
                >
                  <div>
                    <div className="p-3 pb-0">
                      <BlogCoverVisual
                        slug={post.slug}
                        title={post.title}
                        category={post.category}
                        coverImageUrl={post.cover_image_url}
                        size="card"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
                          {post.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            post.is_published !== false
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-[#f2f1ed] text-[#5f5e59]'
                          }`}
                        >
                          {post.is_published !== false ? 'Published' : 'Draft'}
                        </span>
                      </div>

                      <h3 className="mt-4 text-[18px] font-semibold leading-snug text-[#111110]">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-[#5f5e59]">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#f0eee8] px-6 py-3.5">
                    <span className="text-[12px] text-[#8e8c84]">
                      {post.published_at} · {post.read_time_minutes} min
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        title="View article"
                        aria-label="View article"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#5f5e59] transition-colors hover:border-[#111110] hover:text-[#111110]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        type="button"
                        title="Edit article"
                        aria-label="Edit article"
                        onClick={() => openEditDrawer('blog_posts', post)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#f5f4f0]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete article"
                        aria-label="Delete article"
                        onClick={() => handleDelete('blog_posts', post.id, post.title)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-red-700 transition-colors hover:border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* === EXPERIENCE, SERVICES, SKILLS, TESTIMONIALS, EDUCATION, RESEARCH, FAQS (clean card grids with Edit/Delete) === */}
          {(['experiences', 'services', 'skill_categories', 'testimonials', 'education', 'research_items', 'faqs'] as TabKey[]).includes(tab) && (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredList((portfolio as any)[tab] || []).map((item: any) => {
                const heading = item.job_title || item.title || item.name || item.author_name || item.degree || item.question;
                const sub = item.company_name || item.institution || (item.role_title ? `${item.role_title} · ${item.company_name}` : '') || item.layout_tier || '';
                const body =
                  item.summary ||
                  item.description ||
                  item.highlight_quote ||
                  item.details ||
                  item.answer ||
                  (Array.isArray(item.primary_skills) ? [...item.primary_skills, ...(item.secondary_skills || [])].join(' · ') : '');

                return (
                  <article key={item.id} className="flex flex-col justify-between rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[16px] font-semibold leading-snug text-[#111110]">{heading}</h3>
                        {(item.is_current || item.dates || item.start_date) && (
                          <span className="shrink-0 rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
                            {item.is_current ? 'Current' : item.dates || `${item.start_date}–${item.end_date}`}
                          </span>
                        )}
                      </div>
                      {sub && <p className="mt-1 text-[12.5px] font-medium text-[#78766e]">{sub}</p>}
                      {body && <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-[#5f5e59]">{body}</p>}
                    </div>
                    <div className="mt-5 flex items-center justify-end gap-1.5 border-t border-[#f0eee8] pt-4">
                      <button
                        type="button"
                        title="Edit item"
                        aria-label="Edit item"
                        onClick={() => openEditDrawer(tab, item)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#f5f4f0]"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Delete item"
                        aria-label="Delete item"
                        onClick={() => handleDelete(tab, item.id, heading)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e5e3dc] text-red-700 transition-colors hover:border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* === INQUIRIES INBOX === */}
          {tab === 'inquiries' && (
            <div className="space-y-4">
              {filteredList(inquiries).length === 0 ? (
                <div className="rounded-2xl border border-[#e5e3dc] bg-white p-12 text-center">
                  <Inbox className="mx-auto h-8 w-8 text-[#b5b2a9]" />
                  <p className="mt-3 text-[15px] font-semibold text-[#111110]">Inbox is empty</p>
                  <p className="mt-1 text-[13.5px] text-[#5f5e59]">
                    Messages submitted via irfanhasan.xyz/contact appear right here in real time.
                  </p>
                </div>
              ) : (
                filteredList(inquiries).map((inq) => (
                  <div key={inq.id} className="rounded-2xl border border-[#e5e3dc] bg-white p-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-[15.5px] font-semibold text-[#111110]">
                            {inq.name || 'Visitor'}
                          </h3>
                          <a href={`mailto:${inq.email}`} className="text-[13px] text-[#5f5e59] hover:underline">
                            {inq.email}
                          </a>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                              inq.status === 'replied'
                                ? 'bg-emerald-50 text-emerald-700'
                                : inq.status === 'archived'
                                  ? 'bg-[#f2f1ed] text-[#78766e]'
                                  : 'bg-[#111110] text-white'
                            }`}
                          >
                            {inq.status || 'new'}
                          </span>
                        </div>
                        <p className="mt-1 text-[13.5px] font-medium text-[#5f5e59]">{inq.subject}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={inq.status || 'new'}
                          onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                          className="rounded-lg border border-[#e5e3dc] bg-[#fafaf8] px-2.5 py-1 text-[12px] outline-none"
                        >
                          <option value="new">New</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => handleDelete('contact_inquiries', inq.id, inq.email)}
                          className="rounded-lg border border-[#e5e3dc] p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-line rounded-xl bg-[#fafaf8] p-4 text-[14px] leading-relaxed text-[#111110]">
                      {inq.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>

      {/* === DEDICATED FULL-PAGE CREATE / EDIT WORKSPACE === */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#f6f5f1]">
          <form onSubmit={handleSaveDraft} className="flex h-full w-full flex-col">
            {/* Full-Width Sticky Editor Header */}
            <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#e5e3dc] bg-white px-5 lg:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e3e0d8] bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#111110] transition-colors hover:border-[#111110]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                <div className="min-w-0 truncate text-[13px] text-[#7c7a72]">
                  <span className="hidden sm:inline">Admin / {TAB_META[drawerCollection as TabKey]?.title} / </span>
                  <span className="font-semibold text-[#111110]">
                    {editingId ? `Edit ${draft.title || draft.job_title || draft.author_name || 'Item'}` : `New ${TAB_META[drawerCollection as TabKey]?.title}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="hidden rounded-full border border-[#e5e3dc] px-4 py-1.5 text-[12.5px] font-medium text-[#5f5e59] hover:text-[#111110] sm:inline-flex"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingDraft}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-[#2a2a28] disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingDraft ? 'Saving...' : editingId ? 'Save changes' : 'Create'}
                </button>
              </div>
            </header>

            {/* Full-Page Scrollable 2-Column Workspace */}
            <div className="flex-1 overflow-y-auto px-5 py-8 lg:px-8">
              <div className="mx-auto max-w-6xl">
                <h2 className="font-editorial mb-6 text-[38px] leading-none text-[#111110] md:text-[44px]">
                  {editingId ? 'Edit' : 'Create'} {TAB_META[drawerCollection as TabKey]?.title || 'Item'}
                </h2>

                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Main Content Column */}
                  <div className="space-y-5 rounded-3xl border border-[#e5e3dc] bg-white p-6 md:p-8 lg:col-span-8">
                    {drawerCollection === 'projects' && (
                      <>
                        <Field label="Title *" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} required />
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Slug" value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} placeholder="auto-from-title" />
                          <Field label="Project Type" value={draft.project_type} onChange={(v) => setDraft({ ...draft, project_type: v })} />
                          <Field label="Client" value={draft.client_name} onChange={(v) => setDraft({ ...draft, client_name: v })} />
                          <Field label="Date Range" value={draft.date_range} onChange={(v) => setDraft({ ...draft, date_range: v })} />
                          <Field label="Status" value={draft.status} onChange={(v) => setDraft({ ...draft, status: v })} />
                          <Field label="Role" value={draft.role} onChange={(v) => setDraft({ ...draft, role: v })} />
                        </div>
                        <RichTextEditor
                          label="Problem Headline / Summary *"
                          value={draft.problem_headline || ''}
                          onChange={(v) => setDraft({ ...draft, problem_headline: v })}
                          rows={3}
                          required
                        />
                        <RichTextEditor
                          label="Case Study — In Short"
                          value={draft.case_study?.in_short || ''}
                          onChange={(v) => setDraft({ ...draft, case_study: { ...(draft.case_study || {}), in_short: v } })}
                          rows={4}
                        />
                        <RichTextEditor
                          label="Case Study — My Contribution"
                          value={draft.case_study?.my_role || ''}
                          onChange={(v) => setDraft({ ...draft, case_study: { ...(draft.case_study || {}), my_role: v } })}
                          rows={4}
                        />
                        <Field label="Impact Summary" value={draft.impact_summary} onChange={(v) => setDraft({ ...draft, impact_summary: v })} />
                        <Field label="Tech Stack (comma separated)" value={arrToCsv(draft.tech_stack)} onChange={(v) => setDraft({ ...draft, tech_stack: csvToArr(v) })} />
                        {(draft.tech_stack || []).length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {(draft.tech_stack || []).map((t: string) => (
                              <span
                                key={t}
                                className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${getTechBadgeStyle(t)}`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                        <Textarea label="Highlights (one per line)" value={arrToLines(draft.highlights)} onChange={(v) => setDraft({ ...draft, highlights: linesToArr(v) })} rows={4} />
                        <MultiImageManager
                          images={Array.isArray(draft.case_study?.gallery) ? draft.case_study.gallery : []}
                          onChange={(gallery) => setDraft({ ...draft, case_study: { ...(draft.case_study || {}), gallery } })}
                        />
                      </>
                    )}

                    {drawerCollection === 'blog_posts' && (
                      <>
                        <Field label="Title *" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} required />
                        <div className="grid gap-4 sm:grid-cols-3">
                          <Field label="Slug" value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} />
                          <Field label="Category" value={draft.category} onChange={(v) => setDraft({ ...draft, category: v })} />
                          <Field label="Read Minutes" type="number" value={draft.read_time_minutes} onChange={(v) => setDraft({ ...draft, read_time_minutes: Number(v) || 5 })} />
                        </div>
                        <RichTextEditor label="Excerpt" value={draft.excerpt || ''} onChange={(v) => setDraft({ ...draft, excerpt: v })} rows={3} />
                        <RichTextEditor label="Content (Markdown editor)" value={draft.content || ''} onChange={(v) => setDraft({ ...draft, content: v })} rows={14} />
                      </>
                    )}

                    {drawerCollection === 'experiences' && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Job Title *" value={draft.job_title} onChange={(v) => setDraft({ ...draft, job_title: v })} required />
                          <Field label="Company Name *" value={draft.company_name} onChange={(v) => setDraft({ ...draft, company_name: v })} required />
                          <Field label="Location" value={draft.location} onChange={(v) => setDraft({ ...draft, location: v })} />
                          <Field label="Work Mode" value={draft.work_mode} onChange={(v) => setDraft({ ...draft, work_mode: v })} />
                          <Field label="Start Date" value={draft.start_date} onChange={(v) => setDraft({ ...draft, start_date: v })} />
                          <Field label="End Date" value={draft.end_date} onChange={(v) => setDraft({ ...draft, end_date: v })} />
                        </div>
                        <RichTextEditor label="Summary" value={draft.summary || ''} onChange={(v) => setDraft({ ...draft, summary: v })} rows={4} />
                        <Field label="Scope Tags (comma separated)" value={arrToCsv(draft.scope_tags)} onChange={(v) => setDraft({ ...draft, scope_tags: csvToArr(v) })} />
                        <Textarea label="Responsibilities (one per line)" value={arrToLines(draft.responsibilities)} onChange={(v) => setDraft({ ...draft, responsibilities: linesToArr(v) })} rows={5} />
                      </>
                    )}

                    {drawerCollection === 'services' && (
                      <>
                        <Field label="Title *" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} required />
                        <RichTextEditor label="Description *" value={draft.description || ''} onChange={(v) => setDraft({ ...draft, description: v })} required rows={5} />
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">Bento Tier</label>
                            <select value={draft.layout_tier || 'third'} onChange={(e) => setDraft({ ...draft, layout_tier: e.target.value })} className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px]">
                              <option value="full">Full Width</option>
                              <option value="half">Half Width</option>
                              <option value="third">One Third</option>
                            </select>
                          </div>
                          <Field label="Icon Type" value={draft.illustration_type} onChange={(v) => setDraft({ ...draft, illustration_type: v })} placeholder="ai / fullstack / cms / security" />
                        </div>
                      </>
                    )}

                    {drawerCollection === 'skill_categories' && (
                      <>
                        <Field label="Category Name *" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} required />
                        <Textarea label="Primary Skills (comma separated)" value={arrToCsv(draft.primary_skills)} onChange={(v) => setDraft({ ...draft, primary_skills: csvToArr(v) })} rows={3} />
                        <Textarea label="Secondary Skills (comma separated)" value={arrToCsv(draft.secondary_skills)} onChange={(v) => setDraft({ ...draft, secondary_skills: csvToArr(v) })} rows={3} />
                      </>
                    )}

                    {drawerCollection === 'testimonials' && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Author Name *" value={draft.author_name} onChange={(v) => setDraft({ ...draft, author_name: v })} required />
                          <Field label="Initials" value={draft.initials} onChange={(v) => setDraft({ ...draft, initials: v })} />
                          <Field label="Role Title" value={draft.role_title} onChange={(v) => setDraft({ ...draft, role_title: v })} />
                          <Field label="Company" value={draft.company_name} onChange={(v) => setDraft({ ...draft, company_name: v })} />
                        </div>
                        <RichTextEditor label="Highlight Quote *" value={draft.highlight_quote || ''} onChange={(v) => setDraft({ ...draft, highlight_quote: v })} required rows={3} />
                        <RichTextEditor label="Full Quote" value={draft.full_quote || ''} onChange={(v) => setDraft({ ...draft, full_quote: v })} rows={5} />
                        <Field label="Linked Project Slug" value={draft.linked_project_slug} onChange={(v) => setDraft({ ...draft, linked_project_slug: v })} />
                      </>
                    )}

                    {drawerCollection === 'education' && (
                      <>
                        <Field label="Degree *" value={draft.degree} onChange={(v) => setDraft({ ...draft, degree: v })} required />
                        <Field label="Institution *" value={draft.institution} onChange={(v) => setDraft({ ...draft, institution: v })} required />
                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Dates" value={draft.dates} onChange={(v) => setDraft({ ...draft, dates: v })} />
                          <Field label="Grade" value={draft.grade} onChange={(v) => setDraft({ ...draft, grade: v })} />
                        </div>
                        <RichTextEditor label="Details" value={draft.details || ''} onChange={(v) => setDraft({ ...draft, details: v })} rows={4} />
                      </>
                    )}

                    {drawerCollection === 'research_items' && (
                      <>
                        <Field label="Title *" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} required />
                        <RichTextEditor label="Description *" value={draft.description || ''} onChange={(v) => setDraft({ ...draft, description: v })} required rows={5} />
                      </>
                    )}

                    {drawerCollection === 'faqs' && (
                      <>
                        <Field label="Question *" value={draft.question} onChange={(v) => setDraft({ ...draft, question: v })} required />
                        <RichTextEditor label="Answer *" value={draft.answer || ''} onChange={(v) => setDraft({ ...draft, answer: v })} required rows={5} />
                      </>
                    )}
                  </div>

                  {/* Sticky Right Sidebar: Media, Links & Publishing */}
                  <div className="space-y-5 lg:col-span-4">
                    {(drawerCollection === 'projects' || drawerCollection === 'blog_posts') && (
                      <div className="rounded-3xl border border-[#e5e3dc] bg-white p-6">
                        <h3 className="mb-4 text-[14px] font-semibold text-[#111110]">Cover Media</h3>
                        <Field
                          label="Cover Image URL"
                          value={draft.cover_image_url}
                          onChange={(v) => setDraft({ ...draft, cover_image_url: v })}
                          placeholder="/images/projects/... or https://..."
                        />
                        {draft.cover_image_url ? (
                          <div className="mt-3 overflow-hidden rounded-2xl border border-[#eceae3] bg-[#fafaf8]">
                            <img src={draft.cover_image_url} alt="Cover preview" className="aspect-[16/10] w-full object-cover object-top" />
                          </div>
                        ) : (
                          <div className="mt-3 flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-[#d8d5cc] bg-[#fafaf8] text-[12px] text-[#8e8c84]">
                            Image preview appears here
                          </div>
                        )}
                      </div>
                    )}

                    {drawerCollection === 'projects' && (
                      <div className="space-y-4 rounded-3xl border border-[#e5e3dc] bg-white p-6">
                        <h3 className="text-[14px] font-semibold text-[#111110]">Links &amp; Flags</h3>
                        <Field label="Live URL" value={draft.live_url} onChange={(v) => setDraft({ ...draft, live_url: v })} placeholder="https://..." />
                        <Field label="GitHub URL" value={draft.github_url} onChange={(v) => setDraft({ ...draft, github_url: v })} placeholder="Leave empty if private" />
                        <div className="space-y-2.5 border-t border-[#f0eee8] pt-3 text-[13px]">
                          <label className="flex items-center gap-2.5"><input type="checkbox" checked={Boolean(draft.featured_on_home)} onChange={(e) => setDraft({ ...draft, featured_on_home: e.target.checked })} /> Featured on home</label>
                          <label className="flex items-center gap-2.5"><input type="checkbox" checked={Boolean(draft.is_open_source)} onChange={(e) => setDraft({ ...draft, is_open_source: e.target.checked })} /> Open source</label>
                          <label className="flex items-center gap-2.5"><input type="checkbox" checked={Boolean(draft.is_ai_featured)} onChange={(e) => setDraft({ ...draft, is_ai_featured: e.target.checked })} /> Applied AI featured</label>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4 rounded-3xl border border-[#e5e3dc] bg-white p-6">
                      <h3 className="text-[14px] font-semibold text-[#111110]">Publishing</h3>
                      {drawerCollection === 'blog_posts' && (
                        <div className="space-y-2.5 text-[13px]">
                          <label className="flex items-center gap-2.5"><input type="checkbox" checked={draft.is_published !== false} onChange={(e) => setDraft({ ...draft, is_published: e.target.checked })} /> Published live</label>
                          <label className="flex items-center gap-2.5"><input type="checkbox" checked={Boolean(draft.featured_on_home)} onChange={(e) => setDraft({ ...draft, featured_on_home: e.target.checked })} /> Featured on home</label>
                        </div>
                      )}
                      {drawerCollection === 'experiences' && (
                        <label className="flex items-center gap-2.5 text-[13px]"><input type="checkbox" checked={Boolean(draft.is_current)} onChange={(e) => setDraft({ ...draft, is_current: e.target.checked })} /> Current role</label>
                      )}
                      <Field
                        label="Display Order"
                        type="number"
                        value={draft.display_order ?? 1}
                        onChange={(v) => setDraft({ ...draft, display_order: Number(v) || 1 })}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Custom Delete Confirmation Modal (replaces browser alert/confirm) */}
      <DeleteConfirmModal
        open={Boolean(deleteTarget)}
        label={deleteTarget?.label || ''}
        deleting={deletingItem}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: any;
  onChange: (val: string) => void;
  required?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">{label}</label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] text-[#111110] outline-none transition-colors focus:border-[#111110] focus:bg-white"
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  required,
  rows = 3,
}: {
  label: string;
  value: any;
  onChange: (val: string) => void;
  required?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-medium text-[#5f5e59]">{label}</label>
      <textarea
        required={required}
        rows={rows}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2.5 text-[13.5px] text-[#111110] outline-none transition-colors focus:border-[#111110] focus:bg-white"
      />
    </div>
  );
}
