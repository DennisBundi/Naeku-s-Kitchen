import { createClient } from '@supabase/supabase-js'

// Server-side Supabase client
// Use this in API routes when you need to bypass RLS or use service role key
// For public inserts, you can use the regular client, but you'll need RLS policies

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// If service role key is provided, use it (bypasses RLS)
// Otherwise, use anon key (requires proper RLS policies)
const supabaseKey = supabaseServiceKey || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabaseServer = createClient(supabaseUrl, supabaseKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
})

