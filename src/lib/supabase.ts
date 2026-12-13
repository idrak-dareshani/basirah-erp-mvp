import { createClient } from '@neon/neon-js';
import { Database } from './database.types';

// Neon Data API (PostgREST-compatible). The export keeps its old name so the
// rest of the app's `supabase.from(...)` queries work unchanged.
const neonUrl = import.meta.env.VITE_NEON_URL;

if (!neonUrl) {
  throw new Error('Missing VITE_NEON_URL environment variable');
}

// allowAnonymous: no sign-in in this demo; the SDK fetches a short-lived
// anonymous token and the database grants that role access.
export const supabase = createClient<Database>(neonUrl, { auth: { allowAnonymous: true } });

// Helper function to handle Supabase errors
export const handleSupabaseError = (error: any) => {
  console.error('Supabase error:', error);
  throw new Error(error.message || 'An unexpected error occurred');
};