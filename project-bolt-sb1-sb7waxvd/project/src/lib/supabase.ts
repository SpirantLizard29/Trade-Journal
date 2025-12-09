import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Trade {
  id: string;
  date: string;
  symbol: string;
  type: 'long' | 'short';
  entry_price: number;
  exit_price: number;
  quantity: number;
  profit_loss: number;
  notes: string;
  created_at: string;
}
