import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin, type UserRow } from '@/lib/supabase';

type Params = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const { id } = params;

  const { data, error } = await supabaseAdmin
    .from('users')
    .select('id, name, email, telephone, created_at')
    .eq('id', id)
    .single();

  if (error) {
    const status = error.code === 'PGRST116' ? 404 : 500; // No rows found
    return NextResponse.json({ error: error.message }, { status });
  }

  return NextResponse.json({ user: data }, { status: 200 });
}

export async function PUT(req: NextRequest, { params }: Params) {
  const { id } = params;
  const body = await req.json().catch(() => null);

  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { name, email, telephone } = body as Partial<UserRow>;

  const update: Partial<UserRow> = {};
  if (typeof name === 'string') update.name = name;
  if (typeof email === 'string') update.email = email;
  if (typeof telephone === 'string' || telephone === null) update.telephone = telephone ?? null;

  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from('users')
    .update(update)
    .eq('id', id)
    .select('id, name, email, telephone, created_at')
    .single();

  if (error) {
    const status = error.code === 'PGRST116' ? 404 : 500;
    return NextResponse.json({ error: error.message }, { status });
  }

  return NextResponse.json({ user: data }, { status: 200 });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { id } = params;

  const { error } = await supabaseAdmin
    .from('users')
    .delete()
    .eq('id', id);

  if (error) {
    const status = error.code === 'PGRST116' ? 404 : 500;
    return NextResponse.json({ error: error.message }, { status });
  }

  return NextResponse.json({ success: true }, { status: 200 });
}


