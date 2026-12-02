import { supabase } from './supabase.js';

export async function getUser(userId) {

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", userId)
    .single();

  if (error) {
    console.error("Error al consultar users:", error.message);
    return null;
  }

  return data;
}