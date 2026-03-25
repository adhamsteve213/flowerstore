import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://bvqmzjlfcdnzgvnceaue.supabase.co';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ2cW16amxmY2Ruemd2bmNlYXVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTAzNTk5NTgsImV4cCI6MjA2NTkzNTk1OH0.R2d9yDmpkMkZrU4VKw_p8c38-_7VqFjKYSZrKyPoG6k';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
