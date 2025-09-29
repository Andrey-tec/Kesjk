import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin, type UserRow } from '@/lib/supabase';

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('id, name, email, telephone, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ users: data ?? [] }, { status: 200 });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { name, email, telephone } = body as Partial<UserRow>;

  if (!name || !email) {
    return NextResponse.json({ error: 'Fields name and email are required' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('users')
    .insert({ name, email, telephone: telephone ?? null })
    .select('id, name, email, telephone, created_at')
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ user: data }, { status: 201 });
}


