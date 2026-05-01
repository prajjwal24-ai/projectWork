import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ldqyeiszhzrrdilwecgv.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkcXllaXN6aHpycmRpbHdlY2d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1NjU0ODYsImV4cCI6MjA5MzE0MTQ4Nn0._CbhcFgqNpI0mGpNXocuIHehze1IrGWgePvnyJ7vJps'

export const supabase = createClient(supabaseUrl, supabaseKey)