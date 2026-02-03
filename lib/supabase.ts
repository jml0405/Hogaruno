import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('Supabase URL or Anon Key missing! Check your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        storage: {
            getItem: (key) => {
                // In Node/Server environments, return null to avoid AsyncStorage crash
                if (typeof window === 'undefined') {
                    return Promise.resolve(null);
                }
                return AsyncStorage.getItem(key);
            },
            setItem: (key, value) => {
                if (typeof window === 'undefined') {
                    return Promise.resolve();
                }
                return AsyncStorage.setItem(key, value);
            },
            removeItem: (key) => {
                if (typeof window === 'undefined') {
                    return Promise.resolve();
                }
                return AsyncStorage.removeItem(key);
            },
        },
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
});
