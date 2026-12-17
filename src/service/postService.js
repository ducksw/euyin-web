import { supabase } from "./supabase.js";

export async function getPosts(legionId) {
  const { data, error } = await supabase
    .from("posts")
    .select(
      `
      id,
      title,
      content,
      created_at,
      legion_id,
      user_id,
      users (
        id,
        name,
        avatar_url,
        role_id
      ),
      replies (
        id,
        content,
        created_at,
        user_id,
        users (
          id,
          name,
          avatar_url,
          role_id
        )
      )
    `,
    )
    .eq("legion_id", legionId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener publicaciones:", error);
    return [];
  }

  return data;
}

export async function createPost({ legionId, userId, title, content }) {
  const { data, error } = await supabase
    .from("posts")
    .insert({
      legion_id: legionId,
      user_id: userId,
      title,
      content,
    })
    .select()
    .single();

  if (error) {
    console.error("Error al crear publicación:", error);
    return null;
  }

  return data;
}
