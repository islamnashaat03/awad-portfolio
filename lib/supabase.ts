import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export function createPortfolioClient() {
  if (process.env.PORTFOLIO_STATIC_REVIEW === "1" || !url || !key) return null;
  const server = typeof window === "undefined";
  return createClient(url, key, {
    auth: { persistSession: !server, autoRefreshToken: !server, detectSessionInUrl: false },
    ...(server ? { global: { fetch: (input: RequestInfo | URL, init?: RequestInit) => fetch(input, { ...init, cache: "no-store" }) } } : {}),
  });
}
