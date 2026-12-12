import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../config';

export interface Comment {
  id: number;
  slug: string;
  name: string;
  body: string;
  created_at: string;
}

const base = () => `${SUPABASE_URL}/rest/v1/comments`;

const headers = () => ({
  apikey: SUPABASE_ANON_KEY,
  Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
});

export async function listComments(slug: string): Promise<Comment[]> {
  const q = `?slug=eq.${encodeURIComponent(slug)}&select=id,slug,name,body,created_at&order=created_at.asc&limit=200`;
  const res = await fetch(base() + q, { headers: headers() });
  if (!res.ok) throw new Error(`读取失败（${res.status}）`);
  return (await res.json()) as Comment[];
}

export async function addComment(input: {
  slug: string;
  name: string;
  password: string;
  body: string;
}): Promise<Comment> {
  const res = await fetch(base(), {
    method: 'POST',
    headers: { ...headers(), Prefer: 'return=representation' },
    body: JSON.stringify({
      slug: input.slug,
      name: input.name,
      body: input.body,
      password_hash: await sha256(input.password),
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`发表失败（${res.status}）${text ? '：' + text.slice(0, 120) : ''}`);
  }
  const rows = (await res.json()) as Comment[];
  return rows[0];
}

async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}
