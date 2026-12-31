/**
 * Private admin mode (Add City Studio & local custom city management).
 * Automatically enabled ONLY in local development (`npm run dev`) or when
 * explicitly enabled via `VITE_ENABLE_ADMIN=true` in a private environment.
 * Always disabled in public production deployments (Netlify / Vercel / Cloudflare).
 */
export const IS_ADMIN_ENABLED: boolean =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN === 'true';
