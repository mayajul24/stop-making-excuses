import { createClient } from '@supabase/supabase-js'
import { isDemo } from './demo'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Always null in demo mode, so a visitor can never touch the real data.
 * Otherwise null until the env vars are set. Every call site checks for this instead
 * of assuming it exists — the app has to keep working on localStorage alone
 * for anyone running it without a Supabase project wired up.
 */
export const supabase =
  !isDemo && url && anonKey ? createClient(url, anonKey) : null
