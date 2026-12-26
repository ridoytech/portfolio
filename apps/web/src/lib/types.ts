export interface SiteSettings {
  id: number;
  brand_name: string;
  owner_name: string;
  role_headline: string;
  hero_title_line1: string;
  hero_title_line2: string;
  hero_subtitle: string;
  hero_primary_cta_label: string;
  hero_primary_cta_href: string;
  hero_secondary_cta_label: string;
  hero_secondary_cta_href: string;
  hero_badge_text: string;
  hero_left_card_title: string;
  hero_left_card_subtitle: string;
  hero_right_card_title: string;
  hero_right_card_subtitle: string;
  hero_social_proof: string;
  hero_bottom_tagline: string;
  portrait_url: string;
  location: string;
  availability_text: string;
  cv_url: string;
  agency_name: string;
  agency_url: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin_url: string;
  github_url: string;
  footer_bio: string;
  copyright_text: string;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
  page_scope: string;
  display_order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  problem_headline: string;
  tagline: string;
  project_type: string;
  client_name: string;
  industry: string;
  category: string;
  role: string;
  date_range: string;
  status: string;
  impact_summary: string;
  featured_on_home: boolean;
  is_open_source: boolean;
  is_ai_featured: boolean;
  live_url: string;
  github_url: string;
  demo_url: string;
  cover_image_url?: string;
  tech_stack: string[];
  highlights: string[];
  case_study: Record<string, any>;
  display_order: number;
}

export interface ImpactMetric {
  id: string;
  metric_value: string;
  metric_label: string;
  detail: string;
  linked_project_slug: string;
  display_order: number;
}

export interface ExperienceItem {
  id: string;
  job_title: string;
  company_name: string;
  company_type: string;
  location: string;
  work_mode: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  summary: string;
  scope_tags: string[];
  responsibilities: string[];
  linked_products: { title: string; slug: string; status: string }[];
  display_order: number;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  dates: string;
  grade: string;
  details: string;
  display_order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  layout_tier: 'full' | 'half' | 'third' | string;
  illustration_type: string;
  proof_links: { label: string; slug: string }[];
  display_order: number;
}

export interface ApproachItem {
  id: string;
  title: string;
  body: string;
  bullet_points: string[];
  tags: string[];
  layout_span: string;
  display_order: number;
}

export interface SkillCategoryItem {
  id: string;
  name: string;
  primary_skills: string[];
  secondary_skills: string[];
  display_order: number;
}

export interface TestimonialItem {
  id: string;
  author_name: string;
  initials: string;
  relationship: string;
  role_title: string;
  company_name: string;
  highlight_quote: string;
  full_quote: string;
  source_url: string;
  linked_project_slug: string;
  display_order: number;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  cover_image_url?: string;
  published_at: string;
  read_time_minutes: number;
  is_published: boolean;
  featured_on_home: boolean;
  display_order: number;
}

export interface ResearchItem {
  id: string;
  title: string;
  description: string;
  item_type: string;
  display_order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  display_order: number;
}

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export interface PortfolioPayload {
  mode: string;
  site_settings: SiteSettings;
  hero_stats: HeroStat[];
  projects: ProjectItem[];
  impact_metrics: ImpactMetric[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  services: ServiceItem[];
  approaches: ApproachItem[];
  skill_categories: SkillCategoryItem[];
  testimonials: TestimonialItem[];
  blog_posts: BlogPostItem[];
  research_items: ResearchItem[];
  faqs: FaqItem[];
}
