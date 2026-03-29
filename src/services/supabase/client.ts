import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

const isPlaceholderValue = (value: string | undefined) =>
  !value || value.includes("your-project.supabase.co") || value.includes("your-anon-key");

if (isPlaceholderValue(supabaseUrl) || isPlaceholderValue(supabaseAnonKey)) {
  throw new Error("Supabase is not configured. Update EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in .env.");
}

const configuredSupabaseUrl = supabaseUrl!;
const configuredSupabaseAnonKey = supabaseAnonKey!;

export const supabase = createClient(configuredSupabaseUrl, configuredSupabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
