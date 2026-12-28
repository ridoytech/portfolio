'use client';

import { useRef, useState } from 'react';
import {
  AlertTriangle,
  Bold,
  Code2,
  Eye,
  Heading2,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';

export const PRESET_TECH_STACK = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'Supabase',
  'Prisma',
  'Redis',
  'MongoDB',
  'MySQL',
  'PHP',
  'Laravel',
  'Tailwind CSS',
  'Docker',
  'Git',
  'Applied AI',
  'RAG',
  'pgvector',
];

export async function uploadToSupabaseMedia(
  file: File,
  supabaseUrl: string,
  anonKey: string,
  authToken: string,
): Promise<string> {
  const safeExt = (file.name.split('.').pop() || 'png').replace(/[^a-z0-9]/gi, '').toLowerCase();
  const baseName = file.name
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'image';
  const filePath = `${Date.now()}-${baseName}.${safeExt}`;

  const res = await fetch(`${supabaseUrl}/storage/v1/object/portfolio-media/${filePath}`, {
    method: 'POST',
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${authToken}`,
      'Content-Type': file.type || 'image/png',
      'x-upsert': 'true',
    },
    body: file,
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || 'Upload failed');
  }

  return `${supabaseUrl}/storage/v1/object/public/portfolio-media/${filePath}`;
}

export function getTechBadgeStyle(tech: string): string {
  const t = String(tech || '').toLowerCase();
  if (t.includes('next')) return 'border-[#27272a] bg-[#18181b] text-white';
  if (t.includes('nest')) return 'border-[#fecdd3] bg-[#fff1f2] text-[#e0234e]';
  if (t.includes('postgres')) return 'border-[#bfdbfe] bg-[#eff6ff] text-[#336791]';
  if (t.includes('typescript') || t === 'ts') return 'border-[#bae6fd] bg-[#f0f9ff] text-[#1d63b8]';
  if (t.includes('tailwind')) return 'border-[#a5f3fc] bg-[#ecfeff] text-[#0284c7]';
  if (t.includes('node')) return 'border-[#bbf7d0] bg-[#f0fdf4] text-[#2f855a]';
  if (t.includes('mongo')) return 'border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]';
  if (t.includes('supabase')) return 'border-[#a7f3d0] bg-[#ecfdf5] text-[#059669]';
  if (t.includes('redis')) return 'border-[#fecaca] bg-[#fef2f2] text-[#dc2626]';
  if (t.includes('docker')) return 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]';
  if (t.includes('prisma')) return 'border-[#c7d2fe] bg-[#eef2ff] text-[#4338ca]';
  if (t.includes('laravel')) return 'border-[#fed7aa] bg-[#fff7ed] text-[#ea580c]';
  if (t.includes('php')) return 'border-[#ddd6fe] bg-[#f5f3ff] text-[#6d28d9]';
  if (t.includes('mysql')) return 'border-[#bae6fd] bg-[#f0f9ff] text-[#00758f]';
  if (t.includes('react')) return 'border-[#a5f3fc] bg-[#ecfeff] text-[#0891b2]';
  if (t.includes('git')) return 'border-[#fed7aa] bg-[#fff7ed] text-[#ea580c]';
  if (t.includes('ai') || t.includes('llm') || t.includes('rag') || t.includes('pgvector')) {
    return 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]';
  }
  return 'border-[#e5e3dc] bg-[#fafaf8] text-[#3b3a36]';
}

export function TechStackPicker({
  selected,
  onChange,
}: {
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  const [custom, setCustom] = useState('');
  const list = Array.isArray(selected) ? selected : [];

  const addTech = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    if (list.some((x) => x.toLowerCase() === clean.toLowerCase())) return;
    onChange([...list, clean]);
  };

  const removeTech = (name: string) => {
    onChange(list.filter((x) => x !== name));
  };

  const handleAddCustom = () => {
    if (!custom.trim()) return;
    addTech(custom);
    setCustom('');
  };

  const availablePresets = PRESET_TECH_STACK.filter(
    (p) => !list.some((s) => s.toLowerCase() === p.toLowerCase()),
  );

  return (
    <div className="rounded-2xl border border-[#e5e3dc] bg-[#fafaf8] p-4">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[12.5px] font-semibold text-[#111110]">
          Tech Stack ({list.length})
        </label>
        <span className="text-[11px] text-[#7c7a72]">Click any tag below to add</span>
      </div>

      {/* Selected stack pills (shown at the top with × remove) */}
      <div className="mt-3 flex min-h-[42px] flex-wrap items-center gap-1.5 rounded-xl border border-[#e2dfd7] bg-white p-2.5">
        {list.length === 0 ? (
          <span className="px-1 text-[12px] text-[#9c9a92]">No technologies selected yet...</span>
        ) : (
          list.map((t) => (
            <span
              key={t}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11.5px] font-semibold ${getTechBadgeStyle(t)}`}
            >
              {t}
              <button
                type="button"
                onClick={() => removeTech(t)}
                aria-label={`Remove ${t}`}
                className="ml-0.5 rounded-full opacity-75 transition-opacity hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))
        )}
      </div>

      {/* Add custom technology */}
      <div className="mt-2.5 flex gap-2">
        <input
          type="text"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAddCustom();
            }
          }}
          placeholder="Add custom tech (e.g. GraphQL, Stripe)..."
          className="flex-1 rounded-xl border border-[#e2dfd7] bg-white px-3.5 py-2 text-[12.5px] text-[#111110] outline-none focus:border-[#111110]"
        />
        <button
          type="button"
          onClick={handleAddCustom}
          className="inline-flex items-center gap-1 rounded-xl bg-[#111110] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#2a2a28]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {/* Click-to-add preset bank */}
      {availablePresets.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#e7e5df] pt-3">
          {availablePresets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => addTech(preset)}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold opacity-80 transition-all hover:-translate-y-0.5 hover:opacity-100 ${getTechBadgeStyle(preset)}`}
            >
              <Plus className="h-2.5 w-2.5" />
              {preset}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function CoverImagePicker({
  value,
  onChange,
  supabaseUrl,
  anonKey,
  authToken,
  onNotify,
}: {
  value: string;
  onChange: (next: string) => void;
  supabaseUrl: string;
  anonKey: string;
  authToken: string;
  onNotify?: (msg: string, kind?: 'ok' | 'err') => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showUrl, setShowUrl] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const publicUrl = await uploadToSupabaseMedia(file, supabaseUrl, anonKey, authToken);
      onChange(publicUrl);
      onNotify?.('Cover image uploaded.');
    } catch {
      onNotify?.('Could not upload image. Check login session.', 'err');
    }
    setUploading(false);
  };

  return (
    <div className="rounded-3xl border border-[#e5e3dc] bg-white p-6">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold text-[#111110]">Cover Media</h3>
        <button
          type="button"
          onClick={() => setShowUrl((v) => !v)}
          className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#7c7a72] hover:text-[#111110]"
        >
          <Link2 className="h-3 w-3" />
          {showUrl ? 'Hide URL' : 'Paste URL'}
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFile(e.target.files?.[0]);
          e.target.value = '';
        }}
      />

      {value ? (
        <div className="group relative overflow-hidden rounded-2xl border border-[#eceae3] bg-[#fafaf8]">
          <img
            src={value}
            alt="Cover preview"
            className="aspect-[16/10] w-full object-cover object-top"
          />
          <button
            type="button"
            onClick={() => onChange('')}
            title="Remove cover image"
            aria-label="Remove cover image"
            className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#111110]/85 text-white shadow-md transition-colors hover:bg-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#dcd9d0] bg-[#fafaf8] px-4 text-center transition-colors hover:border-[#111110] hover:bg-[#f4f2ec]"
        >
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin text-[#0d9488]" />
          ) : (
            <Upload className="h-6 w-6 text-[#7c7a72]" />
          )}
          <span className="text-[12.5px] font-semibold text-[#111110]">
            {uploading ? 'Uploading...' : 'Click to upload cover image'}
          </span>
          <span className="text-[11px] text-[#8e8c84]">PNG, JPG, WebP supported</span>
        </button>
      )}

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e3e0d8] bg-[#fafaf8] px-3 py-2 text-[12px] font-semibold text-[#111110] transition-colors hover:border-[#111110]"
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          {value ? 'Change image' : 'Upload'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] font-semibold text-rose-700 transition-colors hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>

      {showUrl && (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/projects/... or https://..."
          className="mt-3 w-full rounded-xl border border-[#e2dfd7] bg-[#fafaf8] px-3.5 py-2 text-[12.5px] text-[#111110] outline-none focus:border-[#111110] focus:bg-white"
        />
      )}
    </div>
  );
}

export function DeleteConfirmModal({
  open,
  label,
  deleting,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  label: string;
  deleting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/40 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-[26px] border border-[#e5e3dc] bg-white p-7 shadow-[0_28px_64px_-20px_rgba(17,17,16,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-rose-200 bg-rose-50 text-rose-600">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-[#8e8c84] transition-colors hover:bg-[#f2f1ed] hover:text-[#111110]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3
          id="delete-modal-title"
          className="font-editorial mt-5 text-[30px] leading-tight text-[#111110]"
        >
          Delete &ldquo;{label || 'this item'}&rdquo;?
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#5f5e59]">
          This action removes the record from Supabase PostgreSQL and updates{' '}
          <span className="font-semibold text-[#111110]">irfanhasan.xyz</span> immediately.
        </p>

        <div className="mt-7 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-full border border-[#dcd9d0] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#3b3a36] transition-colors hover:border-[#111110] hover:text-[#111110]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_20px_-8px_rgba(225,29,72,0.6)] transition-colors hover:bg-rose-700 disabled:opacity-60"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {deleting ? 'Deleting...' : 'Yes, delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export function RichTextEditor({
  label,
  value,
  onChange,
  rows = 5,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) {
  const [mode, setMode] = useState<'write' | 'preview'>('write');

  const insertWrap = (before: string, after = '') => {
    const cur = value || '';
    onChange(`${cur}${before}text${after}`);
  };

  return (
    <div>
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <label className="text-[12px] font-semibold text-[#3b3a36]">{label}</label>
        <div className="inline-flex items-center rounded-lg border border-[#e3e0d8] bg-[#fafaf8] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setMode('write')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              mode === 'write' ? 'bg-white text-[#111110] shadow-xs' : 'text-[#7c7a72]'
            }`}
          >
            <Pencil className="h-3 w-3" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              mode === 'preview' ? 'bg-white text-[#111110] shadow-xs' : 'text-[#7c7a72]'
            }`}
          >
            <Eye className="h-3 w-3" />
            Preview
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#e2dfd7] bg-white focus-within:border-[#111110]">
        {mode === 'write' && (
          <div className="flex flex-wrap items-center gap-1 border-b border-[#eceae3] bg-[#fafaf8] px-2.5 py-1.5">
            {[
              { icon: Bold, title: 'Bold', fn: () => insertWrap('**', '**') },
              { icon: Italic, title: 'Italic', fn: () => insertWrap('*', '*') },
              { icon: Heading2, title: 'Heading', fn: () => insertWrap('\n## ', '\n') },
              { icon: List, title: 'Bullet list', fn: () => insertWrap('\n- ') },
              { icon: ListOrdered, title: 'Numbered list', fn: () => insertWrap('\n1. ') },
              { icon: Code2, title: 'Inline code', fn: () => insertWrap('`', '`') },
            ].map(({ icon: Icon, title, fn }) => (
              <button
                key={title}
                type="button"
                title={title}
                aria-label={title}
                onClick={fn}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#5f5e59] transition-colors hover:bg-white hover:text-[#111110]"
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
            <span className="ml-auto hidden pr-1 text-[10.5px] text-[#9c9a92] sm:inline">
              Markdown supported
            </span>
          </div>
        )}

        {mode === 'write' ? (
          <textarea
            required={required}
            rows={rows}
            placeholder={placeholder}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            className="w-full resize-y bg-white px-4 py-3 text-[13.5px] leading-relaxed text-[#111110] outline-none"
          />
        ) : (
          <div className="min-h-[120px] whitespace-pre-line bg-[#fafaf8] px-4 py-3 text-[13.5px] leading-relaxed text-[#2c2b28]">
            {value ? value : <span className="italic text-[#9c9a92]">Nothing to preview yet...</span>}
          </div>
        )}
      </div>
    </div>
  );
}

export interface GalleryImageItem {
  url: string;
  caption?: string;
}

export function MultiImageManager({
  images,
  onChange,
  onSetCover,
  supabaseUrl,
  anonKey,
  authToken,
  onNotify,
}: {
  images: GalleryImageItem[];
  onChange: (next: GalleryImageItem[]) => void;
  onSetCover?: (url: string) => void;
  supabaseUrl: string;
  anonKey: string;
  authToken: string;
  onNotify?: (msg: string, kind?: 'ok' | 'err') => void;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [showUrlRow, setShowUrlRow] = useState(false);
  const [newUrl, setNewUrl] = useState('');
  const [newCaption, setNewCaption] = useState('');

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    const added: GalleryImageItem[] = [];
    for (const file of Array.from(files)) {
      try {
        const url = await uploadToSupabaseMedia(file, supabaseUrl, anonKey, authToken);
        added.push({ url, caption: file.name.replace(/\.[^.]+$/, '') });
      } catch {
        onNotify?.(`Failed to upload ${file.name}`, 'err');
      }
    }
    if (added.length > 0) {
      onChange([...(images || []), ...added]);
      onNotify?.(`${added.length} image${added.length > 1 ? 's' : ''} uploaded to gallery.`);
    }
    setUploading(false);
  };

  const addByUrl = () => {
    const trimmed = newUrl.trim();
    if (!trimmed) return;
    onChange([...(images || []), { url: trimmed, caption: newCaption.trim() || undefined }]);
    setNewUrl('');
    setNewCaption('');
  };

  const removeImage = (idx: number) => {
    onChange((images || []).filter((_, i) => i !== idx));
  };

  return (
    <div className="rounded-2xl border border-[#e5e3dc] bg-[#fafaf8] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111110]">
          <ImagePlus className="h-4 w-4 text-[#0d9488]" />
          Media Gallery ({(images || []).length})
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowUrlRow((v) => !v)}
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#7c7a72] hover:text-[#111110]"
          >
            <Link2 className="h-3 w-3" />
            {showUrlRow ? 'Hide URL' : 'Add URL'}
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-3.5 py-1.5 text-[11.5px] font-semibold text-white hover:bg-[#2a2a28] disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
            {uploading ? 'Uploading...' : 'Upload images'}
          </button>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
      />

      {/* Preview Grid or Clean Upload Dropzone */}
      {(images || []).length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <div
              key={img.url + idx}
              className="group relative overflow-hidden rounded-xl border border-[#e3e0d8] bg-white"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f2f1ed]">
                <img
                  src={img.url}
                  alt={img.caption || `Gallery image ${idx + 1}`}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <button
                type="button"
                onClick={() => removeImage(idx)}
                title="Remove image"
                aria-label="Remove image"
                className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111110]/85 text-white shadow-sm transition-colors hover:bg-rose-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                <span className="truncate text-[11px] text-[#5f5e59]">
                  {img.caption || `Image ${idx + 1}`}
                </span>
                {onSetCover && (
                  <button
                    type="button"
                    onClick={() => {
                      onSetCover(img.url);
                      onNotify?.('Updated as cover image.');
                    }}
                    title="Use as cover image"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#e5e3dc] px-2 py-0.5 text-[10px] font-semibold text-[#5f5e59] hover:border-[#0d9488] hover:text-[#0f766e]"
                  >
                    <Star className="h-2.5 w-2.5" />
                    Cover
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="mt-4 flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[#dcd9d0] bg-white px-4 py-8 text-center transition-colors hover:border-[#111110]"
        >
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-[#0d9488]" />
          ) : (
            <Upload className="h-5 w-5 text-[#7c7a72]" />
          )}
          <span className="text-[12.5px] font-semibold text-[#111110]">
            {uploading ? 'Uploading to Supabase Storage...' : 'Upload one or multiple screenshots'}
          </span>
          <span className="text-[11px] text-[#8e8c84]">Stored permanently in Supabase portfolio-media</span>
        </button>
      )}

      {showUrlRow && (
        <div className="mt-3 grid gap-2 border-t border-[#e7e5df] pt-3 sm:grid-cols-12">
          <input
            type="text"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
            placeholder="/images/projects/screenshot.webp or https://..."
            className="rounded-xl border border-[#e2dfd7] bg-white px-3.5 py-2 text-[12.5px] text-[#111110] outline-none focus:border-[#111110] sm:col-span-6"
          />
          <input
            type="text"
            value={newCaption}
            onChange={(e) => setNewCaption(e.target.value)}
            placeholder="Caption (optional)"
            className="rounded-xl border border-[#e2dfd7] bg-white px-3.5 py-2 text-[12.5px] text-[#111110] outline-none focus:border-[#111110] sm:col-span-4"
          />
          <button
            type="button"
            onClick={addByUrl}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#111110] px-3 py-2 text-[12px] font-semibold text-white hover:bg-[#2a2a28] sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </div>
      )}
    </div>
  );
}
