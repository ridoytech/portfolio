-- ============================================================
-- Seed data for Irfan Hasan Portfolio (irfanhasan.xyz)
-- Run after schema.sql in Supabase SQL Editor
-- ============================================================

insert into public.site_settings (id) values (1) on conflict (id) do nothing;

insert into public.hero_stats (value, label, page_scope, display_order) values
  ('5+', 'years shipping products', 'home', 1),
  ('40+', 'projects delivered', 'home', 2),
  ('18+', 'global clients served', 'home', 3),
  ('99.9%', 'API uptime target', 'home', 4);
