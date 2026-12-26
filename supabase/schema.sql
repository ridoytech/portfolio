-- ============================================================
-- Irfan Hasan Portfolio (irfanhasan.xyz) — Supabase PostgreSQL Schema
-- Run this SQL in your Supabase Dashboard -> SQL Editor
-- ============================================================

create extension if not exists "pgcrypto";

-- 1. Site Settings & Profile (singleton row id = 1)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'Irfan.',
  owner_name text not null default 'Irfan Hasan',
  role_headline text not null default 'Full-Stack Software & Applied AI Engineer',
  hero_title_line1 text not null default 'Crafting software',
  hero_title_line2 text not null default 'for a smarter web.',
  hero_subtitle text not null default 'I design and engineer full-stack products, scalable APIs, and applied AI systems — built with clarity from idea to production.',
  hero_primary_cta_label text not null default 'See my work',
  hero_primary_cta_href text not null default '#projects',
  hero_secondary_cta_label text not null default 'Book a call',
  hero_secondary_cta_href text not null default '#contact',
  hero_badge_text text not null default 'AVAILABLE FOR WORK • IRFAN HASAN • ',
  hero_left_card_title text not null default 'Turn ideas into production.',
  hero_left_card_subtitle text not null default 'Architecture, APIs & AI agents built to last.',
  hero_right_card_title text not null default 'Full-stack, end to end.',
  hero_right_card_subtitle text not null default 'Next.js, NestJS, Postgres & cloud scale.',
  hero_social_proof text not null default 'Trusted by founders & engineering teams worldwide.',
  hero_bottom_tagline text not null default 'Less noise.\nMore craft.',
  portrait_url text not null default '/images/irfan-portrait.png',
  location text not null default 'Dhaka, Bangladesh',
  availability_text text not null default 'Open to remote & global roles',
  cv_url text not null default '/contact?subject=CV%20Request',
  agency_name text not null default 'Independent Studio',
  agency_url text not null default 'https://irfanhasan.xyz',
  email text not null default 'hello@irfanhasan.xyz',
  phone text not null default '+880 1700-000000',
  whatsapp text not null default '+8801700000000',
  linkedin_url text not null default 'https://linkedin.com/in/irfanhasan',
  github_url text not null default 'https://github.com/ridoytech',
  footer_bio text not null default 'Full-stack software engineer building resilient web platforms, NestJS backends, and applied AI tools.',
  copyright_text text not null default '© 2026 Irfan Hasan. All rights reserved.',
  updated_at timestamptz not null default now()
);

-- 2. Hero Stats / Key Facts
create table if not exists public.hero_stats (
  id uuid primary key default gen_random_uuid(),
  value text not null,
  label text not null,
  page_scope text not null default 'home',
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 3. Projects & Case Studies
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  problem_headline text not null,
  tagline text not null default '',
  project_type text not null default 'Client platform',
  client_name text not null default '',
  industry text not null default '',
  category text not null default 'Full-Stack',
  role text not null default 'Lead Full-Stack Engineer',
  date_range text not null default '2025',
  status text not null default 'Live',
  impact_summary text not null default '',
  featured_on_home boolean not null default false,
  is_open_source boolean not null default false,
  is_ai_featured boolean not null default false,
  live_url text not null default '',
  github_url text not null default '',
  demo_url text not null default '',
  cover_image_url text not null default '',
  tech_stack jsonb not null default '[]'::jsonb,
  highlights jsonb not null default '[]'::jsonb,
  case_study jsonb not null default '{}'::jsonb,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Impact Metrics
create table if not exists public.impact_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_value text not null,
  metric_label text not null,
  detail text not null default '',
  linked_project_slug text not null default '',
  display_order integer not null default 0
);

-- 5. Experiences
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  job_title text not null,
  company_name text not null,
  company_type text not null default 'Product Engineering',
  location text not null default 'Remote',
  work_mode text not null default 'Remote',
  start_date text not null,
  end_date text not null default 'Present',
  is_current boolean not null default false,
  summary text not null default '',
  scope_tags jsonb not null default '[]'::jsonb,
  responsibilities jsonb not null default '[]'::jsonb,
  linked_products jsonb not null default '[]'::jsonb,
  display_order integer not null default 0
);

-- 6. Education
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  degree text not null,
  institution text not null,
  dates text not null,
  grade text not null default '',
  details text not null default '',
  display_order integer not null default 0
);

-- 7. Services / Expertise
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  layout_tier text not null default 'third',
  illustration_type text not null default 'ai',
  proof_links jsonb not null default '[]'::jsonb,
  display_order integer not null default 0
);

-- 8. Approach / Principles
create table if not exists public.approaches (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  bullet_points jsonb not null default '[]'::jsonb,
  tags jsonb not null default '[]'::jsonb,
  layout_span text not null default 'normal',
  display_order integer not null default 0
);

-- 9. Skills & Skill Categories
create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  primary_skills jsonb not null default '[]'::jsonb,
  secondary_skills jsonb not null default '[]'::jsonb,
  display_order integer not null default 0
);

-- 10. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  initials text not null,
  relationship text not null default 'Client',
  role_title text not null,
  company_name text not null,
  highlight_quote text not null,
  full_quote text not null,
  source_url text not null default '',
  linked_project_slug text not null default '',
  display_order integer not null default 0
);

-- 11. Blog Posts / Engineering Notes
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null default 'Engineering',
  excerpt text not null default '',
  content text not null default '',
  cover_image_url text not null default '',
  published_at date not null default current_date,
  read_time_minutes integer not null default 5,
  is_published boolean not null default true,
  featured_on_home boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 12. Research Items
create table if not exists public.research_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  item_type text not null default 'interest',
  display_order integer not null default 0
);

-- 13. FAQs
create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  display_order integer not null default 0
);

-- 14. Contact Inquiries
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null default '',
  email text not null,
  subject text not null default 'Portfolio Inquiry',
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- 15. Admin Users (for custom NestJS JWT auth)
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password_hash text not null,
  full_name text not null default 'Irfan Hasan',
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

-- Row Level Security (public read for portfolio content, service_role full access)
alter table public.site_settings enable row level security;
alter table public.hero_stats enable row level security;
alter table public.projects enable row level security;
alter table public.impact_metrics enable row level security;
alter table public.experiences enable row level security;
alter table public.education enable row level security;
alter table public.services enable row level security;
alter table public.approaches enable row level security;
alter table public.skill_categories enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.research_items enable row level security;
alter table public.faqs enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.admin_users enable row level security;

create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read hero_stats" on public.hero_stats for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read impact_metrics" on public.impact_metrics for select using (true);
create policy "Public read experiences" on public.experiences for select using (true);
create policy "Public read education" on public.education for select using (true);
create policy "Public read services" on public.services for select using (true);
create policy "Public read approaches" on public.approaches for select using (true);
create policy "Public read skill_categories" on public.skill_categories for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read published blog_posts" on public.blog_posts for select using (is_published = true);
create policy "Public read research_items" on public.research_items for select using (true);
create policy "Public read faqs" on public.faqs for select using (true);
create policy "Public insert contact_inquiries" on public.contact_inquiries for insert with check (true);
