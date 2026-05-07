import { createSupabaseClient } from "../../packages/api/src/supabase/createSupabaseClient";

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!rawSupabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY",
  );
}

export const supabaseUrl = new URL(rawSupabaseUrl).origin;

export const supabase = createSupabaseClient(supabaseUrl, supabasePublishableKey);
