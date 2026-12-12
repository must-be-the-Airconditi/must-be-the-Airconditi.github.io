// Supabase 项目配置。
// 注册后：Project Settings → API 里复制 Project URL 和 anon public key 填到下面两个引号里。
// anon key 是公开的，可以放进前端；千万不要把 service_role key 放进来。
export const SUPABASE_URL = '';
export const SUPABASE_ANON_KEY = '';
export const COMMENTS_READY = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
