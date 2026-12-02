import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://wxxqnydnmpujkgyliftz.supabase.co";
const SUPABASE_KEY = "sb_publishable_vna4bHAZl7zkOjkcz7s81w_PydfUVx6";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);