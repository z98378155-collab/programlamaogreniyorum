import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const supabaseKey = (
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)
)?.trim();

const isValidUrl = Boolean(
  supabaseUrl &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('your-project-id')
);

const isValidKey = Boolean(
  supabaseKey &&
    supabaseKey.length > 16 &&
    !supabaseKey.includes('your-supabase')
);

export const supabase: SupabaseClient | null =
  isValidUrl && isValidKey ? createClient(supabaseUrl!, supabaseKey!) : null;
