import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://ayrzkebaqwqooryfojje.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5cnprZWJhcXdxb29yeWZvamplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4MzEyNzcsImV4cCI6MjA5NTQwNzI3N30.a_yBuOz1f2BBNfvGANZZizdVcSr0bHb36RBO-4XLeoM';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
