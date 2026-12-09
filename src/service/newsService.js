import { supabase } from "./supabase.js";

export async function getNews() {
  const { data, error } = await supabase
    .from("news")
    .select(`
      id,
      title,
      content,
      image,
      created_by,
      created_at,
      users (
        id,
        name,
        avatar_url,
        role_id
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error obteniendo noticias:", error.message);
    return [];
  }

  return data;
}

// CREAR NOTICIA
export async function createNews({ title, content, image = null }) {
  const {
    data: { user },
    error: authError
  } = await supabase.auth.getUser();

  if (authError || !user) {
    console.error("Debes iniciar sesión.");
    return null;
  }

  const { data, error } = await supabase
    .from("news")
    .insert({
      title,
      content,
      image,
      created_by: user.id
    })
    .select()
    .single();

  if (error) {
    //console.error("Error publicando noticia:", error.message);
    return null;
  }

  return data;
}


