# 留言板（Supabase）接入步骤

1. 注册 <https://supabase.com>（用 GitHub 登录最快），新建一个免费项目，区域选 Singapore 或 Tokyo。
2. 左侧 **SQL Editor** → New query → 把 `supabase/schema.sql` 整段粘进去 → Run。
3. 左侧 **Project Settings → API**，复制两样：
   - `Project URL`（形如 `https://xxxx.supabase.co`）
   - `anon public` key（很长的一串，公开的，可以放前端）
4. 打开 `src/config.ts`，填进这两个引号里：

   ```ts
   export const SUPABASE_URL = 'https://xxxx.supabase.co';
   export const SUPABASE_ANON_KEY = 'eyJhbGciOi...';
   ```

5. `npm run build` → 提交 → 推送，GitHub Actions 会自动重新部署。

> 不要填 `service_role` key：那个能绕过所有权限，绝不能在网页里出现。

## 数据结构

`public.comments`：

| 列 | 说明 |
|---|---|
| `id` | 自增主键 |
| `slug` | 属于哪篇文章（文章的 id，比如 `hello-notes`） |
| `name` | 访客随便起的名字（1–24 字） |
| `body` | 留言内容（1–1000 字） |
| `password_hash` | 访客密码的 SHA-256，用来以后验证“这条是我的” |
| `created_at` | 时间 |

RLS 已开启：所有人可读、可插入；不开放修改和删除。

## 想关掉留言

把 `src/config.ts` 里两个值清空即可，页面会显示“留言板还没接上数据库”，不会报错。
