import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';
import { INITIAL_STORE, PortfolioStore } from './default-data';

export type CollectionName = Exclude<keyof PortfolioStore, 'site_settings'>;

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseService.name);
  private supabase: SupabaseClient | null = null;
  private localPath = path.join(process.cwd(), 'data', 'portfolio-store.json');
  private memoryStore: PortfolioStore = structuredClone(INITIAL_STORE);

  onModuleInit() {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

    if (url && key && !url.includes('your-project-ref')) {
      this.supabase = createClient(url, key, { auth: { persistSession: false } });
      this.logger.log('Connected to Supabase PostgreSQL');
    } else {
      this.logger.warn('SUPABASE_URL not configured — using local JSON persistence fallback');
      this.ensureLocalStore();
    }
  }

  get mode(): 'supabase' | 'local' {
    return this.supabase ? 'supabase' : 'local';
  }

  private ensureLocalStore() {
    const dir = path.dirname(this.localPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(this.localPath)) {
      try {
        const raw = fs.readFileSync(this.localPath, 'utf-8');
        this.memoryStore = { ...structuredClone(INITIAL_STORE), ...JSON.parse(raw) };
      } catch {
        this.memoryStore = structuredClone(INITIAL_STORE);
        this.persistLocal();
      }
    } else {
      this.memoryStore = structuredClone(INITIAL_STORE);
      this.persistLocal();
    }
  }

  private persistLocal() {
    const dir = path.dirname(this.localPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(this.localPath, JSON.stringify(this.memoryStore, null, 2), 'utf-8');
  }

  async getSettings(): Promise<Record<string, any>> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
      if (!error && data) return data;
    }
    return this.memoryStore.site_settings;
  }

  async updateSettings(payload: Record<string, any>): Promise<Record<string, any>> {
    const clean = { ...payload, id: 1, updated_at: new Date().toISOString() };
    if (this.supabase) {
      const { data, error } = await this.supabase
        .from('site_settings')
        .upsert(clean, { onConflict: 'id' })
        .select()
        .single();
      if (error) throw new Error(error.message);
      return data;
    }
    this.memoryStore.site_settings = { ...this.memoryStore.site_settings, ...clean };
    this.persistLocal();
    return this.memoryStore.site_settings;
  }

  async list(collection: CollectionName): Promise<Record<string, any>[]> {
    if (this.supabase) {
      const orderField = collection === 'contact_inquiries' ? 'created_at' : 'display_order';
      const ascending = collection !== 'contact_inquiries';
      const { data, error } = await this.supabase
        .from(collection)
        .select('*')
        .order(orderField, { ascending });
      if (!error && data) return data;
    }
    const items = [...(this.memoryStore[collection] || [])];
    if (collection === 'contact_inquiries') {
      return items.sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')));
    }
    return items.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
  }

  async getBySlug(collection: CollectionName, slug: string): Promise<Record<string, any> | null> {
    if (this.supabase) {
      const { data, error } = await this.supabase.from(collection).select('*').eq('slug', slug).maybeSingle();
      if (!error && data) return data;
    }
    return (this.memoryStore[collection] || []).find((item) => item.slug === slug) || null;
  }

  async create(collection: CollectionName, payload: Record<string, any>): Promise<Record<string, any>> {
    const record = {
      ...payload,
      id: payload.id || crypto.randomUUID(),
      created_at: new Date().toISOString(),
    };
    if (this.supabase) {
      const { id: _id, ...insertPayload } = record;
      const { data, error } = await this.supabase.from(collection).insert(insertPayload).select().single();
      if (error) throw new Error(error.message);
      return data;
    }
    this.memoryStore[collection] = [...(this.memoryStore[collection] || []), record];
    this.persistLocal();
    return record;
  }

  async update(collection: CollectionName, id: string, payload: Record<string, any>): Promise<Record<string, any>> {
    const clean = { ...payload };
    delete clean.id;
    if (this.supabase) {
      const { data, error } = await this.supabase.from(collection).update(clean).eq('id', id).select().single();
      if (error) throw new Error(error.message);
      return data;
    }
    const list = this.memoryStore[collection] || [];
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) throw new Error('Record not found');
    const updated = { ...list[idx], ...clean };
    list[idx] = updated;
    this.memoryStore[collection] = list;
    this.persistLocal();
    return updated;
  }

  async remove(collection: CollectionName, id: string): Promise<{ deleted: true; id: string }> {
    if (this.supabase) {
      const { error } = await this.supabase.from(collection).delete().eq('id', id);
      if (error) throw new Error(error.message);
      return { deleted: true, id };
    }
    this.memoryStore[collection] = (this.memoryStore[collection] || []).filter((item) => item.id !== id);
    this.persistLocal();
    return { deleted: true, id };
  }

  async getFullPortfolio() {
    const [
      site_settings,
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
    ] = await Promise.all([
      this.getSettings(),
      this.list('hero_stats'),
      this.list('projects'),
      this.list('impact_metrics'),
      this.list('experiences'),
      this.list('education'),
      this.list('services'),
      this.list('approaches'),
      this.list('skill_categories'),
      this.list('testimonials'),
      this.list('blog_posts'),
      this.list('research_items'),
      this.list('faqs'),
    ]);

    return {
      mode: this.mode,
      site_settings,
      hero_stats,
      projects,
      impact_metrics,
      experiences,
      education,
      services,
      approaches,
      skill_categories,
      testimonials,
      blog_posts: blog_posts.filter((p) => p.is_published !== false),
      research_items,
      faqs,
    };
  }
}
