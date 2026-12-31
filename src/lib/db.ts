import type { Database } from "@/types/database.types";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

if (!supabaseUrl) {
  throw new Error("Missing supabase Url");
}

if (!supabaseKey) {
  throw new Error("Missing Supabase API key");
}

try {
  new URL(supabaseUrl);
} catch (error) {
  throw new Error("Invalid Supabase format");
}

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);
