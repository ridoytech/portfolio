import { NextResponse } from 'next/server';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || '';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name = '', email, subject = 'Portfolio Inquiry', message } = body || {};

    if (!email || !message) {
      return NextResponse.json({ error: 'Email and message are required.' }, { status: 400 });
    }

    // 1. Forward to NestJS API if configured
    if (API_BASE_URL) {
      try {
        const res = await fetch(`${API_BASE_URL}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (res.ok) return NextResponse.json(await res.json());
      } catch {
        // Fall through to Supabase direct insert
      }
    }

    // 2. Direct insert into Supabase PostgreSQL
    if (SUPABASE_URL && SUPABASE_ANON_KEY) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/contact_inquiries`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ name, email, subject, message, status: 'new' }),
      });
      if (!res.ok) {
        const err = await res.text();
        return NextResponse.json({ error: err || 'Database error' }, { status: 500 });
      }
      const rows = await res.json();
      return NextResponse.json({ ok: true, inquiry: rows[0] });
    }

    return NextResponse.json({ ok: true, local: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Failed to submit inquiry' }, { status: 500 });
  }
}
