import { createClient, SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: SupabaseClient | null = null;

export const getSupabase = (): SupabaseClient => {
  if (supabaseInstance) return supabaseInstance;

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase URL and Anon Key are required. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in the environment variables.'
    );
  }

  supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  return supabaseInstance;
};

// For backward compatibility or simple use cases where we know it exists
export const supabase = (() => {
  try {
    return getSupabase();
  } catch (e) {
    // Return a proxy that throws on any access to provide a clear error message
    return new Proxy({} as SupabaseClient, {
      get: () => {
        throw new Error('Supabase client not initialized. Check your environment variables.');
      }
    });
  }
})();

export type Role = 'admin' | 'guru' | 'staff';

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  nip?: string;
  created_at: string;
}

export interface Student {
  id: string;
  nis: string;
  name: string;
  class: string;
  created_at: string;
}

export interface AttendanceEmployee {
  id: string;
  user_id: string;
  date: string;
  check_in: string | null;
  check_out: string | null;
  status: 'hadir' | 'izin' | 'sakit' | 'alfa';
}

export interface AttendanceStudent {
  id: string;
  student_id: string;
  teacher_id: string;
  date: string;
  status: 'hadir' | 'izin' | 'sakit' | 'alfa';
  notes?: string;
}
