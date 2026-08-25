import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Configuration keys from environment or local storage
const getSupabaseConfig = () => {
  const envUrl = (import.meta as any).env?.VITE_SUPABASE_URL || (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_URL || '';
  const envKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || (import.meta as any).env?.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  const storedUrl = typeof window !== 'undefined' ? localStorage.getItem('supabase_url') || '' : '';
  const storedKey = typeof window !== 'undefined' ? localStorage.getItem('supabase_anon_key') || '' : '';

  const url = storedUrl || envUrl;
  const key = storedKey || envKey;

  const isConfigured = Boolean(
    url && 
    key && 
    url.startsWith('http') && 
    !url.includes('your-project') && 
    !key.includes('your-anon-key')
  );

  return { url, key, isConfigured };
};

let supabaseInstance: SupabaseClient | null = null;

export const getSupabase = (): SupabaseClient | null => {
  const { url, key, isConfigured } = getSupabaseConfig();
  
  if (!isConfigured) {
    return null;
  }

  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(url, key, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
        },
      });
    } catch (err) {
      console.warn('Failed to initialize Supabase client:', err);
      return null;
    }
  }

  return supabaseInstance;
};

export const saveSupabaseCredentials = (url: string, key: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('supabase_url', url.trim());
    localStorage.setItem('supabase_anon_key', key.trim());
    supabaseInstance = null; // reset instance
  }
};

export const clearSupabaseCredentials = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('supabase_url');
    localStorage.removeItem('supabase_anon_key');
    supabaseInstance = null;
  }
};

export const checkSupabaseStatus = async (): Promise<{ connected: boolean; message: string; url?: string }> => {
  const { url, isConfigured } = getSupabaseConfig();
  if (!isConfigured) {
    return {
      connected: false,
      message: 'Supabase credentials not configured. Running in Demo & Local Persistence mode with full features enabled.',
    };
  }

  const client = getSupabase();
  if (!client) {
    return {
      connected: false,
      message: 'Invalid Supabase client configuration.',
    };
  }

  try {
    const { error } = await client.from('profiles').select('id').limit(1);
    if (error && error.code !== 'PGRST116') {
      return {
        connected: false,
        message: `Supabase reached, but table query returned: ${error.message}. (Run the SQL schema in Supabase SQL editor)`,
        url,
      };
    }
    return {
      connected: true,
      message: 'Connected successfully to live Supabase database!',
      url,
    };
  } catch (err: any) {
    return {
      connected: false,
      message: `Connection test failed: ${err.message || err}`,
      url,
    };
  }
};
