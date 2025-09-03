import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = 'https://ghmcfjmsaidzatfamsxs.supabase.co';
const SUPABASE_KEY =  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdobWNmam1zYWlkemF0ZmFtc3hzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MjA4MzYsImV4cCI6MjA3MjQ5NjgzNn0.qWGR0xlabjZ1x2qOqhrBgyrGfhwHC2aV6CoQG6HBP9Y';
 
export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);