import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://fxunzscwlsnusyswirsy.supabase.co";
const supabaseKey = "sb_publishable_NWOQ3LBWE6CP8V2sYiVBag_mNVt1IeD";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
