import { supabase } from "./supabase.js";

export async function getUsers() {

  const { data, error } = await supabase
    .from("users")
    .select("*");

  if (error) {
    console.error("Error al consultar usuarios:", error.message);
    return [];
  }

  return data;
}

export async function getUserProfile(username) {
  const { data, error } = await supabase
    .from("users")
    .select(`
      id,
      name,
      avatar_url,
      bio,
      last_seen,
      created_at,
      imperio_id,
      is_private,
      role_id,
      roles (
        id,
        name
      )
    `)
    .eq("name", username)
    .maybeSingle();

  if (error) {
    console.error("Error al obtener perfil:", error.message);
    return null;
  }

  return data;
}
