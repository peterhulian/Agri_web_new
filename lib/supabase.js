import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// REPLACE THESE WITH YOUR ACTUAL SUPABASE KEYS
const supabaseUrl = 'https://czouarhwrubdjlavdhxo.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN6b3Vhcmh3cnViZGpsYXZkaHhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2ODU2MzYsImV4cCI6MjA4MTI2MTYzNn0.b3bn4nZ_B_ITFQe7HL-Gdv9i9SVUi0j0HQQRavUtEQ8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});